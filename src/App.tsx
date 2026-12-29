import { useMemo, useState, type ReactNode } from 'react';
import {
  evidenceLabels,
  indications,
  introFacts,
  phases,
  prf,
  quiz,
  rfa,
  technique,
  titleBlock,
  type Bi,
} from './content';
import { BodyScene, HeroScene, PrfScene, RfaScene, TechniqueScene } from './three/scenes';
import { LazyStage, clamp } from './three/shared';

const NAV: [string, string][] = [
  ['overview', 'نظرة عامة'],
  ['rfa', 'الاستئصال RFA'],
  ['prf', 'النبضي PRF'],
  ['technique', 'الطريقة'],
  ['phases', 'المراحل'],
  ['indications', 'دواعي الاستعمال'],
  ['quiz', 'اختبر نفسك'],
];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

// Keep number runs ("100,000–500,000", "2 × 20", "45 V") in left-to-right order inside Arabic text.
const NUM_RE = /\d[\d,.\u2013\u2014\u2212\-\u00a0 ×]*\d[A-Za-z]*|\d[A-Za-z]*/g;
const iso = (s: string) => s.replace(NUM_RE, (m) => `\u2066${m}\u2069`);

function En({ children }: { children: ReactNode }) {
  return (
    <span className="en" dir="ltr" lang="en">
      {children}
    </span>
  );
}

function Pair({ en, ar }: Bi) {
  return (
    <div className="pair">
      <p className="en" dir="ltr" lang="en">
        {en}
      </p>
      <p className="ar" lang="ar">
        {iso(ar)}
      </p>
    </div>
  );
}

function SecHead({ no, en, ar, lead }: { no: string; en: string; ar: string; lead?: string }) {
  return (
    <header className="sec-head">
      <span className="sec-no">{no}</span>
      <div>
        <p className="kicker" dir="ltr" lang="en">
          {en}
        </p>
        <h2>{ar}</h2>
        {lead && <p className="sec-lead">{lead}</p>}
      </div>
    </header>
  );
}

function Lines({ items }: { items: (Bi & { key?: boolean; warn?: boolean })[] }) {
  return (
    <ul className="lines">
      {items.map((l, i) => (
        <li key={i} className={`ln ${l.key ? 'is-key' : ''} ${l.warn ? 'is-warn' : ''}`}>
          <span className="ln-dot" aria-hidden />
          <div>
            <p className="en" dir="ltr" lang="en">
              {l.en}
            </p>
            <p className="ar" lang="ar">
              {iso(l.ar)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Slider({
  label,
  unit,
  value,
  min,
  max,
  step = 1,
  onChange,
  tone = 'teal',
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  tone?: 'teal' | 'amber' | 'red';
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className={`ctl ctl-${tone}`}>
      <span className="ctl-top">
        <span className="ctl-label">{label}</span>
        <b className="ctl-val">
          {value}
          <small> {unit}</small>
        </b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ['--p' as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

// ---------------------------------------------------------------------------
// Hero
// ---------------------------------------------------------------------------

function Hero() {
  const [rfOn, setRfOn] = useState(true);
  return (
    <>
      <section className="hero" id="overview">
        <div className="hero-copy">
          <p className="eyebrow">
            {iso(titleBlock.eyebrow.ar)} · <En>{titleBlock.eyebrow.en}</En>
          </p>
          <h1>{iso(titleBlock.title.ar)}</h1>
          <p className="hero-en" dir="ltr" lang="en">
            {titleBlock.title.en}
          </p>
          <p className="hero-sub">
            {iso(titleBlock.subtitle.ar)} — <En>{titleBlock.subtitle.en}</En>
          </p>
          <div className="lead-card">
            <Pair {...titleBlock.lead} />
          </div>
          <div className="hero-actions">
            <a className="btn" href="#rfa">
              ابدأ الرحلة التفاعلية ↓
            </a>
            <a className="btn btn-ghost" href="#quiz">
              اختبر نفسك
            </a>
          </div>
        </div>

        <div className="stage-col">
          <div className="stage-wrap">
            <LazyStage camera={[1.3, 1.45, 5.6]}>
              <HeroScene blocked={rfOn} />
            </LazyStage>
            <div className="hud hud-top">
              <span className={`tag ${rfOn ? 'tag-hot' : ''}`}>{rfOn ? '⚡ التردد الراديوي: يعمل' : '⏸ التردد: متوقف'}</span>
            </div>
            <div className="hud hud-bottom legend">
              <span>
                <i className="sw sw-nerve" /> العصب
              </span>
              <span>
                <i className="sw sw-cannula" /> القنية 22G
              </span>
              <span>
                <i className="sw sw-tip" /> الطرف النشط
              </span>
            </div>
          </div>
          <button className={`btn btn-block ${rfOn ? 'btn-ghost' : 'btn-primary'}`} onClick={() => setRfOn((v) => !v)}>
            {rfOn ? '⏸ أوقف التردد — ترجع إشارات الألم' : '⚡ شغّل التردد الراديوي — تتوقف إشارات الألم'}
          </button>
          <p className="hint">اسحب المشهد بإصبعك أو الفأرة لتدويره، وقرّب/بعّد بإصبعين أو بعجلة الفأرة.</p>
        </div>
      </section>

      <section className="facts" aria-label="أرقام أساسية">
        {introFacts.map((f) => (
          <div className="fact" key={f.value}>
            <b dir="ltr">{f.value}</b>
            <span>{iso(f.ar)}</span>
            <small dir="ltr" lang="en">
              {f.en}
            </small>
          </div>
        ))}
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// RFA section
// ---------------------------------------------------------------------------

function RfaSection() {
  const [temp, setTemp] = useState(70);
  const [cur, setCur] = useState(160);
  const [time, setTime] = useState(30);
  const growth = clamp(time / 90, 0, 1);
  const lesion = clamp((temp - 50) / 30, 0, 1) * clamp(cur / 200, 0, 1);
  const sizePct = Math.round(growth * (0.22 + 0.78 * lesion) * 100);
  const danger = temp > 80;
  const curOk = cur >= 200;
  const timeOk = time >= 90;

  return (
    <section className="section" id="rfa">
      <SecHead no="01" en={rfa.title.en} ar={rfa.title.ar} lead="حرّك المقابض: الحرارة والزمن والتيار تغيّر شكل وحجم منطقة التأثير حول الطرف النشط." />
      <div className="sec-grid">
        <div className="content">
          <Lines items={rfa.lines} />
          <div className="side-effects">
            <h3>
              الآثار الجانبية الشائعة <En>Side effects</En>
            </h3>
            <div className="chips">
              {rfa.sideEffects.items.map((s) => (
                <span className="chip chip-warn" key={s.en}>
                  {iso(s.ar)} <En>{s.en}</En>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="stage-col">
          <div className={`stage-wrap ${danger ? 'is-danger' : ''}`}>
            <LazyStage camera={[1.45, 1.55, 5.8]}>
              <RfaScene temp={temp} current={cur} time={time} />
            </LazyStage>
            <div className="hud hud-top">
              <span className={`tag ${danger ? 'tag-danger' : 'tag-hot'}`}>{temp} °C</span>
              <span className="tag">{cur} mA</span>
              <span className="tag">{time} s</span>
            </div>
            <div className="hud hud-bottom legend">
              <span>
                <i className="sw sw-heat" /> منطقة التأثير (بمحاذاة الطرف)
              </span>
              <span>
                <i className="sw sw-plate" /> اللوحة الأرضية
              </span>
            </div>
          </div>
          <div className="controls">
            <Slider label="درجة الحرارة" unit="°C" value={temp} min={50} max={100} onChange={setTemp} tone={danger ? 'red' : 'amber'} />
            <Slider label="التيار الكهربائي" unit="mA" value={cur} min={0} max={250} step={5} onChange={setCur} tone="teal" />
            <Slider label="زمن التطبيق" unit="s" value={time} min={0} max={120} step={5} onChange={setTime} tone="teal" />
          </div>
          <div className="status-row">
            <span className={`status ${danger ? 'st-bad' : 'st-ok'}`}>{iso(danger ? '⚠ أكثر من 80° — خطر' : '✓ الحرارة ضمن الحد الآمن')}</span>
            <span className={`status ${curOk ? 'st-ok' : 'st-mid'}`}>{iso(curOk ? '✓ التيار المستهدف 200 mA' : `التيار أقل من الهدف (${cur}/200 mA)`)}</span>
            <span className={`status ${timeOk ? 'st-ok' : 'st-mid'}`}>{iso(timeOk ? '✓ أقصى نمو عند 90 ث' : 'منطقة التأثير ما زالت تنمو')}</span>
          </div>
          <div className="meter">
            <span>حجم منطقة التأثير</span>
            <div className="meter-bar">
              <i style={{ width: `${sizePct}%` }} />
            </div>
            <b>{sizePct}%</b>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// PRF section
// ---------------------------------------------------------------------------

function Waveform({ mode }: { mode: 'prf' | 'rfa' }) {
  const w = 320;
  const h = 84;
  const base = 70;
  const top = 14;
  const pts =
    mode === 'prf'
      ? `0,${base} 0,${top} 6.4,${top} 6.4,${base} 160,${base} 160,${top} 166.4,${top} 166.4,${base} ${w},${base}`
      : `0,${base} 5,${top} ${w - 5},${top} ${w},${base}`;
  return (
    <div className="wave" dir="ltr">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1={base} x2={w} y2={base} stroke="rgba(120,190,210,.25)" strokeWidth="1" />
        <polyline points={pts} fill="none" stroke={mode === 'prf' ? '#38c8ff' : '#ff7a45'} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <span className="wave-play" />
      <div className="wave-axis">
        <span>0</span>
        <span>500</span>
        <span>1000 ms</span>
      </div>
    </div>
  );
}

function PrfSection() {
  const [mode, setMode] = useState<'prf' | 'rfa'>('prf');
  return (
    <section className="section" id="prf">
      <SecHead no="02" en={prf.title.en} ar={prf.title.ar} lead="بدّل بين النمطين وشاهد الفرق: حرارة منخفضة بمجال كهربائي كثيف، أم حرارة عالية تُخثّر النسيج." />
      <div className="sec-grid">
        <div className="content">
          <div className="toggle" role="tablist" aria-label="نمط التردد">
            <button role="tab" aria-selected={mode === 'prf'} className={mode === 'prf' ? 'on on-prf' : ''} onClick={() => setMode('prf')}>
              الترددات النبضية <En>PRF</En>
            </button>
            <button role="tab" aria-selected={mode === 'rfa'} className={mode === 'rfa' ? 'on on-rfa' : ''} onClick={() => setMode('rfa')}>
              الاستئصال <En>RFA</En>
            </button>
          </div>
          {mode === 'prf' ? (
            <Lines items={prf.lines} />
          ) : (
            <div className="pair-box">
              <p className="ar">في الاستئصال (RFA) يستمر التيار باستمرار فترتفع الحرارة وتُخثّر الأنسجة العصبية — النتيجة حاجز دائم نسبياً أمام إشارات الألم.</p>
              <p className="en" dir="ltr" lang="en">
                In radiofrequency ablation (RFA) the current is continuous, so the tissue heats up and nervous tissue is coagulated — a longer-lasting block.
              </p>
              <p className="ar muted">ارجع إلى «الاستئصال RFA» أعلاه لتفاصيله الكاملة.</p>
            </div>
          )}
        </div>

        <div className="stage-col">
          <div className="stage-wrap">
            <LazyStage camera={[1.45, 1.55, 5.8]}>
              <PrfScene mode={mode} />
            </LazyStage>
            <div className="hud hud-top">
              <span className={`tag ${mode === 'prf' ? 'tag-cool' : 'tag-danger'}`}>
                {mode === 'prf' ? '≈ 42 °C — حرارة غير مدمّرة' : '≈ 80 °C — تخثير حراري'}
              </span>
            </div>
            <div className="hud hud-bottom legend">
              <span>
                <i className={`sw ${mode === 'prf' ? 'sw-cool' : 'sw-heat'}`} /> {mode === 'prf' ? 'مجال كهربائي كثيف' : 'منطقة تخثير'}
              </span>
            </div>
          </div>

          <div className="wave-card">
            <div className="wave-head">
              <b>{iso(mode === 'prf' ? 'النمط النبضي: 2 هرتز × 20 ملي ثانية' : 'النمط المستمر (RFA)')}</b>
              <En>{mode === 'prf' ? '20 ms burst · 480 ms quiet · twice per second' : 'continuous current'}</En>
            </div>
            <Waveform mode={mode} />
          </div>

          <div className="mini-facts">
            <div className="mini">
              <b dir="ltr">20 ms</b>
              <span>مدة الدفعة</span>
            </div>
            <div className="mini">
              <b dir="ltr">480 ms</b>
              <span>فترة التوقف</span>
            </div>
            <div className="mini">
              <b dir="ltr">2 / s</b>
              <span>مرات في الثانية</span>
            </div>
            <div className="mini">
              <b className="ok">✓</b>
              <span>لا فقدان إحساس أو حركة</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Technique section
// ---------------------------------------------------------------------------

function TechniqueSection() {
  const [step, setStep] = useState(0);
  const [impedance, setImpedance] = useState(320);
  const ok = impedance <= 400;
  return (
    <section className="section" id="technique">
      <SecHead no="03" en={technique.title.en} ar={technique.title.ar} lead="اضغط على أي خطوة لتراها على المجسم، وجرّب تغيير قيمة الممانعة الكهربائية." />
      <div className="sec-grid">
        <div className="content">
          <ol className="steps">
            {technique.steps.map((s, i) => (
              <li key={i}>
                <button className={`step ${step === i ? 'on' : ''}`} onClick={() => setStep(i)} aria-pressed={step === i}>
                  <span className="step-no">{i + 1}</span>
                  <span className="step-body">
                    <span className="en" dir="ltr" lang="en">
                      {s.en}
                    </span>
                    <span className="ar" lang="ar">
                      {iso(s.ar)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="step-nav">
            <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
              → السابق
            </button>
            <button className="btn" disabled={step === 3} onClick={() => setStep((s) => Math.min(3, s + 1))}>
              التالي ←
            </button>
          </div>
        </div>

        <div className="stage-col">
          <div className="stage-wrap">
            <LazyStage camera={[1.45, 1.55, 5.8]}>
              <TechniqueScene step={step} impedanceOk={ok} />
            </LazyStage>
            <div className="hud hud-top">
              <span className="tag tag-ok">{iso(`الخطوة ${step + 1} / 4`)}</span>
              <span className="tag">2 × 20 ms</span>
              {step === 3 && <span className="tag tag-cool">45 V · دقيقتان</span>}
            </div>
          </div>
          <div className={`impedance ${ok ? '' : 'is-bad'}`}>
            <Slider
              label="الممانعة الكهربائية"
              unit="Ω"
              value={impedance}
              min={150}
              max={650}
              step={10}
              onChange={setImpedance}
              tone={ok ? 'teal' : 'red'}
            />
            <p className={`imp-msg ${ok ? 'st-ok' : 'st-bad'}`}>
              {iso(ok ? `✓ الممانعة ${impedance} ≤ 400 — لا حاجة لحقن` : `⚠ الممانعة ${impedance} > 400 — احقن محلولاً ملحياً طبيعياً أو مخدراً موضعياً`)}
            </p>
            <p className="hint">
              <En>If impedance is more than 400, inject normal saline or local anaesthetic solution.</En>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Phases section
// ---------------------------------------------------------------------------

function PhasesSection() {
  const [active, setActive] = useState(0);
  const cards: { n: string; title: string; en: string; body: Bi | null; tone: 'teal' | 'amber' | 'violet' | 'red'; tag?: string }[] = [
    { n: '1', title: phases.items[0].ar, en: phases.items[0].en, body: null, tone: 'teal' },
    { n: '2', title: phases.items[1].ar, en: phases.items[1].en, body: phases.items[2], tone: 'amber', tag: '3 أسابيع' },
    { n: '3', title: phases.items[3].ar, en: phases.items[3].en, body: null, tone: 'violet', tag: 'أقصر من RFA' },
    { n: '4', title: phases.items[4].ar, en: phases.items[4].en, body: null, tone: 'red', tag: 'تكيّف عصبي' },
  ];
  const cur = cards[active];
  return (
    <section className="section" id="phases">
      <SecHead no="04" en={phases.title.en} ar={phases.title.ar} lead="ما الذي يحدث بعد الترددات الراديوية النبضية؟ اختر مرحلة لقراءتها." />
      <div className="phase-timeline" dir="ltr">
        <i style={{ width: `${(active / 3) * 100}%` }} />
      </div>
      <div className="phases">
        {cards.map((c, i) => (
          <button key={c.n} className={`phase-card tone-${c.tone} ${active === i ? 'on' : ''}`} onClick={() => setActive(i)} aria-pressed={active === i}>
            <span className="phase-no">{c.n}</span>
            <span className="phase-title">{iso(c.title)}</span>
            {c.tag && <span className="phase-tag">{c.tag}</span>}
          </button>
        ))}
      </div>
      <div className={`phase-detail tone-${cur.tone}`}>
        <div className="phase-detail-head">
          <span className="phase-no">{cur.n}</span>
          <En>{cur.en}</En>
        </div>
        <p className="ar">{iso(cur.title)}</p>
        {cur.body && (
          <div className="phase-note">
            <p className="en" dir="ltr" lang="en">
              {cur.body.en}
            </p>
            <p className="ar">{iso(cur.body.ar)}</p>
          </div>
        )}
        {active === 2 && (
          <div className="phase-note">
            <p className="ar">{iso('التأثير العلاجي موجود لكن مدته أقصر من الاستئصال بالترددات الراديوية (RFA).')}</p>
          </div>
        )}
        {active === 3 && (
          <div className="phase-note">
            <p className="ar">عودة الألم سببها تكيّف الخلايا العصبية، وليست تجدد النسيج العصبي.</p>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Indications section (3D body map)
// ---------------------------------------------------------------------------

function IndicationsSection() {
  const [sel, setSel] = useState<string>('trigeminal');
  const current = indications.find((i) => i.id === sel) ?? indications[0];
  const methodText: Record<string, string> = { RFA: 'RFA', PRF: 'PRF', both: 'RFA + PRF' };
  return (
    <section className="section" id="indications">
      <SecHead no="05" en="Indications" ar="دواعي الاستعمال" lead="اضغط على النقطة المضيئة في المجسم أو على اسم الحالة في القائمة." />
      <div className="sec-grid">
        <div className="content">
          <ul className="ind-list">
            {indications.map((ind) => (
              <li key={ind.id}>
                <button className={`ind ${sel === ind.id ? 'on' : ''}`} onClick={() => setSel(ind.id)} aria-pressed={sel === ind.id}>
                  <span className="ind-no">{ind.n}</span>
                  <span className="ind-name">
                    {iso(ind.short.ar)}
                    <En>{ind.short.en}</En>
                  </span>
                  <span className={`ev ev-${ind.evidence}`}>{evidenceLabels[ind.evidence].ar}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="stage-col">
          <div className="stage-wrap stage-tall">
            <LazyStage camera={[0.8, 1.15, 3.45]} fov={40}>
              <BodyScene selected={sel} onSelect={setSel} />
            </LazyStage>
            <div className="hud hud-top">
              <span className="tag tag-ok">
                {iso(`${current.n} · ${current.short.ar}`)}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="ind-detail">
        <div className="ind-detail-head">
          <span className="ind-no">{current.n}</span>
          <div>
            <h3>{iso(current.short.ar)}</h3>
            <En>{current.short.en}</En>
          </div>
          <div className="ind-tags">
            <span className="chip chip-teal">{methodText[current.method]}</span>
            <span className={`ev ev-${current.evidence}`}>{evidenceLabels[current.evidence].ar}</span>
          </div>
        </div>
        <div className="pair">
          <p className="en" dir="ltr" lang="en">
            {current.en}
          </p>
          <p className="ar">{iso(current.ar)}</p>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Quiz
// ---------------------------------------------------------------------------

function QuizSection() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = quiz[idx];
  const total = quiz.length;
  const pct = useMemo(() => Math.round((score / total) * 100), [score, total]);

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 >= total) {
      setDone(true);
    } else {
      setIdx((v) => v + 1);
      setPicked(null);
    }
  };
  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <section className="section" id="quiz">
      <SecHead no="06" en="Self-check" ar="اختبر نفسك" lead={`${total} أسئلة قصيرة على أفكار الملزمة — النتيجة تظهر فوراً.`} />
      {done ? (
        <div className="quiz-done">
          <div className="quiz-ring" style={{ ['--v' as string]: `${pct * 3.6}deg` }}>
            <b>{pct}%</b>
            <span>
              {score} / {total}
            </span>
          </div>
          <div>
            <h3>{pct >= 80 ? 'ممتاز! أنت متمكّن من الموضوع.' : pct >= 50 ? 'جيد — راجع الأقسام التي أخطأت فيها.' : 'راجع الملخصات التفاعلية ثم أعد المحاولة.'}</h3>
            <p className="muted">أعد المحاولة في أي وقت؛ لا يوجد حفظ للنتيجة.</p>
            <button className="btn" onClick={restart}>
              أعد الاختبار
            </button>
          </div>
        </div>
      ) : (
        <div className="quiz-card">
          <div className="quiz-top">
            <span className="quiz-count">
              السؤال {idx + 1} / {total}
            </span>
            <div className="quiz-progress">
              <i style={{ width: `${((idx + (picked !== null ? 1 : 0)) / total) * 100}%` }} />
            </div>
            <span className="quiz-score">النقاط: {score}</span>
          </div>
          <p className="en q-en" dir="ltr" lang="en">
            {q.q.en}
          </p>
          <h3 className="q-ar">{iso(q.q.ar)}</h3>
          <div className="options">
            {q.options.map((o, i) => {
              let cls = 'opt';
              if (picked !== null) {
                if (i === q.answer) cls += ' is-right';
                else if (i === picked) cls += ' is-wrong';
                else cls += ' is-dim';
              }
              return (
                <button key={i} className={cls} onClick={() => pick(i)} disabled={picked !== null}>
                  <span className="opt-key">{['أ', 'ب', 'ج', 'د'][i]}</span>
                  <span className="opt-text">
                    <span className="ar">{iso(o.ar)}</span>
                    <En>{o.en}</En>
                  </span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className={`explain ${picked === q.answer ? 'is-right' : 'is-wrong'}`}>
              <b>{picked === q.answer ? '✓ إجابة صحيحة' : '✗ إجابة غير صحيحة'}</b>
              <p className="en" dir="ltr" lang="en">
                {q.explain.en}
              </p>
              <p className="ar">{iso(q.explain.ar)}</p>
              <button className="btn" onClick={next}>
                {idx + 1 >= total ? 'اعرض النتيجة' : 'السؤال التالي ←'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#overview" aria-label="أعلى الصفحة">
            <span className="brand-mark" aria-hidden>
              <svg viewBox="0 0 100 100" width="26" height="26">
                <rect width="100" height="100" rx="22" fill="#0b2530" />
                <path d="M8 50h20l8-26 12 52 10-38 6 12h28" fill="none" stroke="#2fd4d4" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="brand-text">
              <b>الترددات الراديوية</b>
              <small>تفاعلي 3D</small>
            </span>
          </a>
          <nav className="nav" aria-label="أقسام الموقع">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <RfaSection />
        <PrfSection />
        <TechniqueSection />
        <PhasesSection />
        <IndicationsSection />
        <QuizSection />
      </main>

      <footer className="site-footer">
        <p>
          مبني من ملزمة: <b>Radiofrequency Treatment — Pain Management – Practical | Dr. Mohamed Abbas</b>
        </p>
        <p className="muted">للأغراض التعليمية فقط. المحتوى العلمي مأخوذ من الملزمة كما هو مع ترجمة عربية، والتجسيمات تقريبية للتوضيح.</p>
      </footer>
    </div>
  );
}
