import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, type Mesh, type MeshBasicMaterial } from 'three';
import { burstStrength, clamp, Electrode, Field, Floor, GroundPlate, Nerve, Orbit } from './shared';
import { indications } from '../content';

const ACTIVE_LEN = 0.72;

// ---------------------------------------------------------------------------
// 1) Hero: pain pulses travel along the nerve; turn RF on to stop them
// ---------------------------------------------------------------------------

export function HeroScene({ blocked }: { blocked: boolean }) {
  const tipStart = 0.12;
  const cx = tipStart + ACTIVE_LEN / 2;
  return (
    <>
      <Nerve pulses={6} blockedAt={blocked ? cx + 0.02 : null} />
      <Electrode tipStart={tipStart} activeLen={ACTIVE_LEN} heat={blocked ? 0.72 : 0} />
      {blocked && <Field x={cx} halfLen={(ACTIVE_LEN / 2) * 0.95} radius={0.3} heat={0.72} mode="hot" />}
      <Floor />
      <Orbit autoRotate={0.45} target={[0.1, 0.25, 0]} min={3.2} max={9} />
    </>
  );
}

// ---------------------------------------------------------------------------
// 2) RFA: temperature / current / time drive the lesion around the active tip
// ---------------------------------------------------------------------------

export function RfaScene({ temp, current, time }: { temp: number; current: number; time: number }) {
  const tipStart = 0.05;
  const cx = tipStart + ACTIVE_LEN / 2;
  const growth = clamp(time / 90, 0, 1);
  const lesion = clamp((temp - 50) / 30, 0, 1) * clamp(current / 200, 0, 1);
  const heat = growth * (0.22 + 0.78 * lesion);
  const halfLen = (ACTIVE_LEN / 2) * (0.5 + 0.5 * growth);
  const radius = 0.12 + 0.26 * heat;
  const active = heat > 0.1;
  return (
    <>
      <Nerve pulses={6} blockedAt={active ? cx + 0.02 : null} />
      <Electrode tipStart={tipStart} activeLen={ACTIVE_LEN} heat={heat} />
      {active && <Field x={cx} halfLen={halfLen} radius={radius} heat={heat} mode="hot" />}
      {heat > 0.72 && <Field x={cx} halfLen={halfLen * 1.15} radius={radius * 1.2} heat={1} mode="hot" />}
      <GroundPlate tipX={cx} />
      <Floor />
      <Orbit autoRotate={0.25} target={[0.15, 0.15, 0]} min={3.4} max={9.5} />
    </>
  );
}

// ---------------------------------------------------------------------------
// 3) PRF: 2 Hz bursts (20 ms ON / 480 ms quiet) → cool, pulsing field
// ---------------------------------------------------------------------------

function PulsingField({
  x,
  halfLen,
  radius,
  color,
  y = 0.62,
  periodMs = 500,
  onMs = 20,
}: {
  x: number;
  halfLen: number;
  radius: number;
  color: string;
  y?: number;
  periodMs?: number;
  onMs?: number;
}) {
  const core = useRef<Mesh>(null);
  const halo = useRef<Mesh>(null);
  const coreMat = useRef<MeshBasicMaterial>(null);
  const haloMat = useRef<MeshBasicMaterial>(null);
  useFrame(() => {
    const ms = performance.now() % periodMs;
    const p = ms < onMs ? 1 : Math.max(0, 1 - (ms - onMs) / 120);
    if (core.current) core.current.scale.set(halfLen, radius * (1 + p * 0.14), radius * (1 + p * 0.14));
    if (halo.current) halo.current.scale.set(halfLen * 1.32, radius * 1.5 * (1 + p * 0.14), radius * 1.5 * (1 + p * 0.14));
    if (coreMat.current) coreMat.current.opacity = 0.2 + p * 0.32;
    if (haloMat.current) haloMat.current.opacity = (0.2 + p * 0.32) * 0.3;
  });
  return (
    <group position={[x, y, 0]}>
      <mesh ref={core}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshBasicMaterial ref={coreMat} color={color} transparent opacity={0.2} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[1, 24, 18]} />
        <meshBasicMaterial ref={haloMat} color={color} transparent opacity={0.07} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      {/* expanding shock rings, one per burst */}
      <BurstRings radius={radius} color={color} periodMs={periodMs} />
    </group>
  );
}

function BurstRings({ radius, color, periodMs }: { radius: number; color: string; periodMs: number }) {
  const refs = useRef<(Mesh | null)[]>([]);
  const mats = useRef<(MeshBasicMaterial | null)[]>([]);
  useFrame(() => {
    const ms = performance.now() % periodMs;
    const t = clamp(ms / 260, 0, 1);
    for (let i = 0; i < refs.current.length; i++) {
      const m = refs.current[i];
      const mat = mats.current[i];
      if (!m || !mat) continue;
      const s = radius * (1 + t * 1.6 + i * 0.35);
      m.scale.set(s, s, s);
      mat.opacity = ms < 260 ? (1 - t) * 0.5 : 0;
    }
  });
  return (
    <>
      {[0, 1].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[1, 0.012, 8, 48]} />
          <meshBasicMaterial
            ref={(el) => {
              mats.current[i] = el;
            }}
            color={color}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

export function PrfScene({ mode }: { mode: 'prf' | 'rfa' }) {
  const tipStart = 0.05;
  const cx = tipStart + ACTIVE_LEN / 2;
  return (
    <>
      <Nerve pulses={6} blockedAt={mode === 'rfa' ? cx + 0.02 : null} pulseColor={mode === 'rfa' ? '#ffb454' : '#7fe8ff'} />
      <Electrode tipStart={tipStart} activeLen={ACTIVE_LEN} heat={mode === 'rfa' ? 0.85 : 0.05} />
      {mode === 'prf' ? (
        <PulsingField x={cx} halfLen={(ACTIVE_LEN / 2) * 0.98} radius={0.34} color="#38c8ff" />
      ) : (
        <Field x={cx} halfLen={(ACTIVE_LEN / 2) * 0.95} radius={0.34} heat={0.9} mode="hot" />
      )}
      <Floor />
      <Orbit autoRotate={0.25} target={[0.1, 0.25, 0]} min={3.2} max={9} />
    </>
  );
}

// ---------------------------------------------------------------------------
// 4) Technique: electrode approaches the nerve; field on at step 4
// ---------------------------------------------------------------------------

export function TechniqueScene({ step, impedanceOk }: { step: number; impedanceOk: boolean }) {
  const tips = [-0.62, -0.38, -0.12, 0.06];
  const tipStart = tips[Math.max(0, Math.min(3, step))];
  const cx = tipStart + ACTIVE_LEN / 2;
  return (
    <>
      <Nerve pulses={step === 3 ? 6 : 0} blockedAt={step === 3 && impedanceOk ? cx + 0.02 : null} pulseColor="#7fe8ff" />
      <Electrode tipStart={tipStart} activeLen={ACTIVE_LEN} heat={step === 3 ? 0.05 : 0} />
      {step === 3 && (
        <PulsingField x={cx} halfLen={(ACTIVE_LEN / 2) * 0.98} radius={0.32} color={impedanceOk ? '#38c8ff' : '#ff7a45'} periodMs={500} onMs={20} />
      )}
      <Floor />
      <Orbit autoRotate={0.2} target={[0.05, 0.3, 0]} min={3.2} max={9} />
    </>
  );
}

// ---------------------------------------------------------------------------
// 5) Body map: 6 indications as glowing clickable markers on a 3D figure
// ---------------------------------------------------------------------------

const MARKERS: Record<string, [number, number, number]> = {
  trigeminal: [0.1, 1.74, 0.2],
  sphenopalatine: [-0.11, 1.7, 0.16],
  'cervical-facet': [0.06, 1.5, -0.1],
  'cervical-radicular': [0.28, 1.4, -0.02],
  lumbar: [-0.04, 0.92, -0.22],
  sacroiliac: [0.14, 0.74, -0.2],
};

function Marker({
  id,
  position,
  selected,
  onSelect,
}: {
  id: string;
  position: [number, number, number];
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const ring = useRef<Mesh>(null);
  const [hover, setHover] = useState(false);
  useFrame(({ clock }) => {
    if (ring.current) {
      const s = 1 + 0.35 * Math.sin(clock.elapsedTime * 3.2 + position[1] * 4);
      ring.current.scale.setScalar(selected ? 1.5 * s : s);
    }
  });
  return (
    <group position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh renderOrder={10}>
        <sphereGeometry args={[selected ? 0.075 : hover ? 0.062 : 0.052, 18, 18]} />
        <meshBasicMaterial color={selected ? '#ffc65a' : '#2fd4d4'} depthTest={false} toneMapped={false} />
      </mesh>
      <mesh ref={ring} rotation={[0, 0, 0]} renderOrder={9}>
        <ringGeometry args={[0.09, 0.112, 32]} />
        <meshBasicMaterial color={selected ? '#ffc65a' : '#2fd4d4'} transparent opacity={selected ? 0.95 : 0.6} side={2} depthTest={false} />
      </mesh>
    </group>
  );
}

function Figure() {
  const mat = useMemo(
    () => ({ color: '#5fc9dd', transparent: true, opacity: 0.13, roughness: 0.3, metalness: 0.1, depthWrite: false }),
    [],
  );
  return (
    <group>
      {/* head */}
      <mesh position={[0, 1.72, 0]}>
        <sphereGeometry args={[0.21, 28, 22]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* neck */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.085, 0.1, 0.16, 20]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* torso */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.31, 0.24, 0.66, 28]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* shoulders */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.3 * s, 1.4, 0]}>
          <sphereGeometry args={[0.125, 20, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
      {/* arms */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.42 * s, 1.02, 0.02]} rotation={[0, 0, 0.1 * s]}>
          <capsuleGeometry args={[0.072, 0.66, 5, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
      {/* pelvis */}
      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.255, 24, 18]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* legs */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.125 * s, 0.34, 0]}>
          <capsuleGeometry args={[0.095, 0.62, 5, 16]} />
          <meshStandardMaterial {...mat} />
        </mesh>
      ))}
      {/* faint wireframe shell for a "scan" look */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.32, 0.25, 0.68, 9, 3, true]} />
        <meshBasicMaterial color="#2fd4d4" wireframe transparent opacity={0.12} />
      </mesh>
      <mesh position={[0, 1.72, 0]}>
        <sphereGeometry args={[0.212, 12, 8]} />
        <meshBasicMaterial color="#2fd4d4" wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

export function BodyScene({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  return (
    <>
      <Figure />
      {indications.map((ind) => (
        <Marker key={ind.id} id={ind.id} position={MARKERS[ind.id]} selected={selected === ind.id} onSelect={onSelect} />
      ))}
      <Floor y={-0.06} />
      <Orbit autoRotate={0.5} target={[0, 0.95, 0]} min={2.8} max={7.5} minPolar={0.5} maxPolar={1.9} />
    </>
  );
}
