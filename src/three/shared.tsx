import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { AdditiveBlending, type Mesh } from 'three';

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------------------------------------------------------------------------
// Stage: lazy-mounted R3F canvas (only starts webgl when scrolled into view)
// ---------------------------------------------------------------------------

export function LazyStage({
  children,
  camera = [0, 0.6, 6],
  fov = 38,
  className = '',
}: {
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} className={`stage ${className}`} dir="ltr">
      {show ? (
        <Canvas dpr={[1, 1.75]} camera={{ position: camera, fov }} gl={{ antialias: true, alpha: false }}>
          <color attach="background" args={['#06121a']} />
          <fog attach="fog" args={['#06121a', 9, 16]} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 5, 4]} intensity={1.7} />
          <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#2fd4d4" />
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      ) : (
        <div className="stage-placeholder">3D</div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Orbit controls (damping, optional auto rotate)
// ---------------------------------------------------------------------------

export function Orbit({
  autoRotate = 0,
  target = [0, 0, 0],
  min = 2.6,
  max = 11,
  minPolar = 0.35,
  maxPolar = Math.PI / 1.75,
}: {
  autoRotate?: number;
  target?: [number, number, number];
  min?: number;
  max?: number;
  minPolar?: number;
  maxPolar?: number;
}) {
  const { camera, gl } = useThree();
  const ref = useRef<OrbitControls | null>(null);

  useEffect(() => {
    const c = new OrbitControls(camera, gl.domElement);
    c.enableDamping = true;
    c.dampingFactor = 0.08;
    c.enablePan = false;
    c.minDistance = min;
    c.maxDistance = max;
    c.minPolarAngle = minPolar;
    c.maxPolarAngle = maxPolar;
    c.target.set(target[0], target[1], target[2]);
    ref.current = c;
    return () => {
      c.dispose();
      ref.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, gl]);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.target.set(target[0], target[1], target[2]);
    c.autoRotate = autoRotate > 0;
    c.autoRotateSpeed = autoRotate || 0.8;
  }, [autoRotate, target]);

  useFrame(() => ref.current?.update());
  return null;
}

// ---------------------------------------------------------------------------
// Nerve model: axon + translucent myelin segments + travelling pain pulses
// ---------------------------------------------------------------------------

export function Nerve({
  length = 4.6,
  radius = 0.24,
  pulses = 0,
  blockedAt = null,
  position = [0, 0, 0],
  pulseColor = '#ffb454',
}: {
  length?: number;
  radius?: number;
  pulses?: number;
  blockedAt?: number | null;
  position?: [number, number, number];
  pulseColor?: string;
}) {
  const L = length;
  const R = radius;
  const segs = 9;
  const pulseRefs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (!pulses) return;
    const t = clock.elapsedTime;
    for (let i = 0; i < pulses; i++) {
      const m = pulseRefs.current[i];
      if (!m) continue;
      const u = (t * 0.42 + i / pulses) % 1;
      const x = -L / 2 + 0.25 + u * (L - 0.5);
      m.position.set(x, R + 0.12, 0);
      if (blockedAt !== null && x > blockedAt) {
        m.visible = false;
      } else {
        m.visible = true;
        const s = 1 + 0.18 * Math.sin(t * 14 + i * 1.7);
        m.scale.setScalar(s);
      }
    }
  });

  return (
    <group position={position}>
      {/* axon core */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[R * 0.72, R * 0.72, L, 28]} />
        <meshStandardMaterial color="#f2c6a8" roughness={0.55} metalness={0.05} />
      </mesh>
      {/* myelin sheath segments */}
      {Array.from({ length: segs }).map((_, i) => {
        const x = -L / 2 + (i + 0.5) * (L / segs);
        return (
          <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[R, (L / segs) * 0.68, 5, 20]} />
            <meshStandardMaterial
              color="#8fe3f0"
              roughness={0.3}
              metalness={0.1}
              transparent
              opacity={0.5}
              emissive="#14505c"
              emissiveIntensity={0.5}
            />
          </mesh>
        );
      })}
      {/* pain signal pulses */}
      {Array.from({ length: pulses }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            pulseRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.075, 14, 14]} />
          <meshStandardMaterial color={pulseColor} emissive={pulseColor} emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Electrode model: 22G cannula with insulated shaft, hub, active tip and probe
// The group origin is at the START of the active tip; the shaft extends to -X.
// ---------------------------------------------------------------------------

export function Electrode({
  tipStart = 0.1,
  activeLen = 0.72,
  y = 0.62,
  z = 0,
  heat = 0,
}: {
  tipStart?: number;
  activeLen?: number;
  y?: number;
  z?: number;
  heat?: number;
}) {
  const shaftLen = 2.7;
  return (
    <group position={[tipStart, y, z]}>
      {/* insulated shaft */}
      <mesh position={[-shaftLen / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, shaftLen, 20]} />
        <meshStandardMaterial color="#31506b" roughness={0.35} metalness={0.55} />
      </mesh>
      {/* hub */}
      <mesh position={[-shaftLen - 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.17, 0.13, 0.42, 24]} />
        <meshStandardMaterial color="#2fd4d4" roughness={0.3} metalness={0.3} emissive="#0d5a61" emissiveIntensity={0.5} />
      </mesh>
      {/* active tip (non-insulated, distal) */}
      <mesh position={[activeLen / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, activeLen, 20]} />
        <meshStandardMaterial
          color="#ffd08a"
          roughness={0.22}
          metalness={0.85}
          emissive="#ff7a1f"
          emissiveIntensity={0.25 + heat * 2.6}
          toneMapped={heat < 0.6}
        />
      </mesh>
      {/* junction ring */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.082, 0.082, 0.05, 20]} />
        <meshStandardMaterial color="#08141c" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* fine probe inside the cannula */}
      <mesh position={[(activeLen - shaftLen) / 2 + 0.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, shaftLen + activeLen + 0.4, 12]} />
        <meshStandardMaterial color="#d7e4ee" roughness={0.2} metalness={0.9} />
      </mesh>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Field: an ellipsoid of "activity" around the active tip.
// Stays aligned with the tip (parallel) and never projects ahead of the tip.
// ---------------------------------------------------------------------------

export function Field({
  x,
  halfLen,
  radius,
  heat = 0,
  mode = 'hot',
  pulse = 0,
  y = 0.62,
}: {
  x: number;
  halfLen: number;
  radius: number;
  heat?: number;
  mode?: 'hot' | 'cool';
  pulse?: number;
  y?: number;
}) {
  const color = mode === 'hot' ? (heat > 0.72 ? '#ff4a2e' : '#ff9a3c') : '#38c8ff';
  const opacity = mode === 'hot' ? 0.14 + heat * 0.26 : 0.2 + pulse * 0.22;
  const swell = 1 + pulse * 0.1;
  return (
    <group position={[x, y, 0]} scale={[1, swell, swell]}>
      <mesh scale={[halfLen, radius, radius]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh scale={[halfLen * 1.32, radius * 1.55, radius * 1.55]}>
        <sphereGeometry args={[1, 24, 18]} />
        <meshBasicMaterial color={color} transparent opacity={opacity * 0.32} blending={AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Ground plate (return electrode) + faint field line to the active tip
// ---------------------------------------------------------------------------

export function GroundPlate({ tipX }: { tipX: number }) {
  return (
    <group>
      <mesh position={[tipX - 0.6, -1.15, 0.1]} rotation={[-Math.PI / 2.3, 0, 0]}>
        <boxGeometry args={[1.5, 0.06, 0.95]} />
        <meshStandardMaterial color="#3f627a" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[tipX - 0.6, -1.08, 0.1]} rotation={[-Math.PI / 2.3, 0, 0]}>
        <boxGeometry args={[1.56, 0.02, 1.0]} />
        <meshBasicMaterial color="#2fd4d4" transparent opacity={0.35} />
      </mesh>
      {/* faint line from active tip down to the plate */}
      <mesh position={[tipX - 0.25, -0.3, 0.05]} rotation={[0, 0, -0.72]}>
        <cylinderGeometry args={[0.008, 0.008, 1.2, 6]} />
        <meshBasicMaterial color="#2fd4d4" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

// ---------------------------------------------------------------------------
// Soft grid floor (depth cue)
// ---------------------------------------------------------------------------

export function Floor({ y = -1.35 }: { y?: number }) {
  return (
    <group position={[0, y, 0]}>
      <gridHelper args={[16, 32, '#12414d', '#0c2a33']} />
    </group>
  );
}

/** Pulse strength 0..1 for a 500 ms period: ON for 20 ms, then decays during the quiet 480 ms. */
export function burstStrength(nowMs: number): number {
  const ms = nowMs % 500;
  if (ms < 20) return 1;
  return Math.max(0, 1 - (ms - 20) / 120);
}
