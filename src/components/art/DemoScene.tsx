/**
 * Built-in illustrated "footage" for the before/after demo, used until real
 * clips are added. Same drawing, different treatment per side.
 */

const FLAT = "saturate(0.42) contrast(0.74) brightness(1.1)";
const GRADED = "saturate(1.18) contrast(1.1) brightness(0.96)";

function Landscape({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2a44" />
          <stop offset="0.55" stopColor="#c8603a" />
          <stop offset="1" stopColor="#f2a65a" />
        </linearGradient>
        <linearGradient id={`${id}-lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d27a48" />
          <stop offset="1" stopColor="#1a2238" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />
      <circle cx="1060" cy="560" r="92" fill="#ffd7a1" opacity="0.95" />
      <path d="M0 600 L180 470 L330 560 L520 400 L700 545 L880 430 L1060 560 L1250 420 L1440 530 L1600 470 L1600 900 L0 900Z" fill="#6b3a3a" opacity="0.75" />
      <path d="M0 650 L240 540 L420 620 L640 520 L820 610 L1010 540 L1230 630 L1420 560 L1600 620 L1600 900 L0 900Z" fill="#3b2433" />
      <rect y="660" width="1600" height="240" fill={`url(#${id}-lake)`} />
      <g stroke="#ffd7a1" strokeWidth="3" opacity="0.5">
        <line x1="990" y1="700" x2="1130" y2="700" />
        <line x1="1010" y1="730" x2="1110" y2="730" />
        <line x1="1030" y1="765" x2="1090" y2="765" />
      </g>
      <path d="M0 760 C300 730 500 800 820 770 S1300 740 1600 780 L1600 900 L0 900Z" fill="#141826" />
    </svg>
  );
}

function Studio({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.62" cy="0.38" r="0.8">
          <stop offset="0" stopColor="#5a4a3f" />
          <stop offset="1" stopColor="#15110f" />
        </radialGradient>
        <linearGradient id={`${id}-shirt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d3b55" />
          <stop offset="1" stopColor="#1a2233" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-bg)`} />
      <rect x="1130" y="170" width="260" height="380" fill="#7a5a3c" opacity="0.35" />
      <circle cx="1240" cy="280" r="40" fill="#ffb36b" opacity="0.5" />
      <rect x="180" y="520" width="300" height="12" fill="#3a2d25" />
      <path d="M560 900 C560 700 650 610 800 610 C950 610 1040 700 1040 900Z" fill={`url(#${id}-shirt)`} />
      <rect x="760" y="520" width="80" height="110" rx="30" fill="#b07a58" />
      <ellipse cx="800" cy="430" rx="118" ry="140" fill="#c48a64" />
      <path d="M682 400 C680 290 760 260 810 262 C890 265 930 320 918 400 C900 340 860 320 800 322 C740 324 700 350 682 400Z" fill="#1e1612" />
    </svg>
  );
}

function Waveform({ clean }: { clean: boolean }) {
  const bars = Array.from({ length: 140 }, (_, i) => {
    // deterministic pseudo-random amplitude
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const speech = 0.35 + 0.65 * Math.abs(Math.sin(i / 6.5)) * (0.55 + 0.45 * r);
    const uneven = i > 60 && i < 95 ? 0.35 : i > 110 ? 1.25 : 1; // quiet patch, then peaking
    const amp = clean ? 0.72 * speech + 0.08 : Math.min(1, speech * uneven * (0.8 + 0.4 * r));
    return amp;
  });
  return (
    <svg viewBox="0 0 1400 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <rect width="1400" height="600" fill="#0d0d0d" />
      {[150, 300, 450].map((y) => (
        <line key={y} x1="0" x2="1400" y1={y} y2={y} stroke="#292929" strokeDasharray="4 8" />
      ))}
      {bars.map((a, i) => {
        const h = a * 250;
        const noise = clean ? 0 : 18 + (i % 5) * 4;
        return (
          <g key={i}>
            {!clean && <rect x={i * 10 + 2} y={300 - noise} width="6" height={noise * 2} fill="#a0a0a0" opacity="0.35" />}
            <rect
              x={i * 10 + 2}
              y={300 - h}
              width="6"
              height={h * 2}
              className={clean ? "fill-signal" : a > 0.95 ? "fill-paper" : "fill-mute"}
              opacity={clean ? 0.95 : 0.8}
            />
          </g>
        );
      })}
      {!clean && <line x1="0" x2="1400" y1="40" y2="40" stroke="#f5f5f0" strokeOpacity="0.3" />}
    </svg>
  );
}

export function DemoScene({ demo, side }: { demo: string; side: "before" | "after" }) {
  const after = side === "after";
  const id = `${demo}-${side}`;

  if (demo === "audio") return <Waveform clean={after} />;

  if (demo === "talking-head") {
    return (
      <div className="absolute inset-0 overflow-hidden" style={{ filter: after ? GRADED : FLAT }}>
        <div
          className="absolute inset-0"
          style={{ transform: after ? "scale(1.3) translate(0%, 4%)" : "translate(14%, 6%) scale(0.95)" }}
        >
          <Studio id={id} />
        </div>
        {after && (
          <p className="absolute inset-x-0 bottom-[11%] text-center font-display text-[clamp(1rem,3.2vw,2.6rem)] font-extrabold uppercase leading-none text-paper [text-shadow:0_2px_12px_rgba(0,0,0,.6)]">
            Every frame <span className="bg-signal px-[0.15em] text-ink">tells</span> a story
          </p>
        )}
      </div>
    );
  }

  const filter = demo === "motion" ? GRADED : after ? GRADED : FLAT;
  const tilt = demo === "raw-final" && !after;

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ filter }}>
      <div className="absolute inset-0" style={{ transform: tilt ? "rotate(1.6deg) scale(1.06)" : undefined }}>
        <Landscape id={id} />
      </div>

      {demo === "raw-final" && after && (
        <>
          <div className="absolute inset-x-0 top-0 h-[11%] bg-black" />
          <div className="absolute inset-x-0 bottom-0 h-[11%] bg-black" />
          <p className="absolute bottom-[16%] left-[6%] font-display text-[clamp(1.1rem,3.6vw,3rem)] font-extrabold uppercase leading-none tracking-tight text-paper">
            Dusk
          </p>
        </>
      )}

      {demo === "motion" && after && (
        <div className="absolute inset-0">
          <svg viewBox="0 0 1600 900" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="1060" cy="560" r="150" fill="none" stroke="#f5f5f0" strokeWidth="2" strokeDasharray="6 14" className="[animation:dash-flow_2.5s_linear_infinite]" />
            <circle cx="1060" cy="560" r="200" fill="none" strokeWidth="3" strokeDasharray="120 1137" className="stroke-signal origin-[1060px_560px] [animation:spin_6s_linear_infinite]" />
            <line x1="1210" y1="480" x2="1360" y2="380" stroke="#f5f5f0" strokeWidth="2" />
          </svg>
          <div className="absolute right-[8%] top-[30%] text-right">
            <p className="tc text-[clamp(0.55rem,1vw,0.8rem)] text-paper">10.85° N, 76.27° E</p>
          </div>
          <div className="absolute bottom-[12%] left-[6%]">
            <p className="font-display text-[clamp(1.1rem,4vw,3.4rem)] font-extrabold uppercase leading-[0.9] text-paper">
              Chapter
              <br />
              one
            </p>
            <span className="mt-3 block h-1 w-24 origin-left bg-signal [animation:grow-x_1.6s_cubic-bezier(0.16,1,0.3,1)_infinite_alternate]" />
          </div>
        </div>
      )}
    </div>
  );
}
