import type { Service } from "@/content/types";

/**
 * Small animated "viewer" scenes for each service. Keyframes live in
 * globals.css; negative delays make the paused still frame meaningful.
 */
export function ServiceArt({ kind }: { kind: Service["art"] }) {
  switch (kind) {
    case "talking-head":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#17120f]">
          <div className="absolute inset-0 [animation:punch-in_4s_steps(1)_infinite] [animation-delay:-2.2s]">
            <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden>
              <rect width="320" height="200" fill="#1d1714" />
              <rect x="226" y="34" width="54" height="80" fill="#3a2b20" />
              <path d="M110 200 C110 150 130 132 160 132 C190 132 210 150 210 200Z" fill="#2a3446" />
              <ellipse cx="160" cy="96" rx="26" ry="31" fill="#a87556" />
              <path d="M134 90 C134 64 150 58 162 58 C178 59 188 70 186 90 C182 76 172 72 160 72 C148 72 140 78 134 90Z" fill="#1e1612" />
            </svg>
          </div>
          <div className="absolute inset-x-0 bottom-[13%] flex justify-center gap-1.5">
            {["Cut", "the", "noise"].map((w, i) => (
              <span
                key={w}
                className={`px-1.5 py-0.5 font-display text-sm font-extrabold uppercase ${i === 2 ? "bg-signal text-ink" : "text-paper"} [animation:caption-pop_4s_infinite]`}
                style={{ animationDelay: `${-2.4 + i * 0.25}s` }}
              >
                {w}
              </span>
            ))}
          </div>
          <div className="absolute inset-0 bg-paper opacity-0 [animation:cut-flash_4s_infinite] [animation-delay:-2.2s]" />
        </div>
      );

    case "motion":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#0f0f0f]">
          <svg viewBox="0 0 320 200" className="absolute inset-0 h-full w-full" aria-hidden>
            <path d="M40 140 C100 30 220 30 280 120" fill="none" stroke="#a0a0a0" strokeOpacity=".5" strokeDasharray="3 5" />
            <line x1="20" x2="300" y1="178" y2="178" stroke="#292929" />
            {[40, 110, 190, 280].map((x) => (
              <rect key={x} x={x - 4} y={174} width="8" height="8" transform={`rotate(45 ${x} 178)`} fill="#f5f5f0" />
            ))}
          </svg>
          {/* square travelling the curve: x linear, y eased, so it follows the arc */}
          <div className="absolute left-[12%] top-[15%] h-[55%] w-[76%]">
            <div className="h-full w-full [animation:mx_3s_linear_infinite_alternate] [animation-delay:-1.1s]">
              <div className="h-full [animation:my_1.5s_cubic-bezier(0.33,0,0.67,1)_infinite_alternate] [animation-delay:-1.1s]">
                <div className="h-5 w-5 -translate-x-1/2 bg-signal [animation:spin_3s_linear_infinite]" />
              </div>
            </div>
          </div>
          <div className="absolute bottom-[6%] left-[6%] right-[6%] h-4">
            <div className="absolute top-0 h-full w-px bg-signal [animation:play-x_3s_linear_infinite_alternate] [animation-delay:-1.1s]" />
          </div>
        </div>
      );

    case "youtube":
      return (
        <div className="absolute inset-0 overflow-hidden bg-[#101010] p-[7%]">
          <div className="relative h-[72%] w-full overflow-hidden bg-gradient-to-br from-[#3a2b26] to-[#141414]">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-paper/90">
                <span className="ml-1 h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-ink" />
              </span>
            </div>
            <span className="absolute bottom-2 left-2 font-display text-xs font-extrabold uppercase text-paper">Part 2</span>
          </div>
          <div className="relative mt-[5%] h-1.5 bg-paper/20">
            <div className="absolute inset-0 origin-left bg-signal [animation:grow-x_6s_linear_infinite] [animation-delay:-3.4s]" />
            {[30, 50, 82].map((x) => (
              <span key={x} className="absolute inset-y-0 w-1 bg-[#101010]" style={{ left: `${x}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between">
            <span className="tc text-[0.6rem] text-mute">Intro</span>
            <span className="tc text-[0.6rem] text-mute">Story</span>
            <span className="tc text-[0.6rem] text-mute">Payoff</span>
          </div>
        </div>
      );

    case "reels":
      return (
        <div className="absolute inset-0 flex items-center justify-center gap-6 overflow-hidden bg-[#0f0f0f]">
          <div className="relative h-[84%] aspect-[9/16] overflow-hidden rounded-[10px] border border-paper/25">
            <div className="absolute inset-0 [animation:clip-cycle_2s_steps(1)_infinite] [animation-delay:-0.6s]" />
            <span className="absolute inset-x-0 top-[58%] text-center font-display text-[0.7rem] font-extrabold uppercase text-ink mix-blend-difference [animation:bounce-cap_0.5s_infinite]">
              <span className="text-paper">Wait</span>
            </span>
            <span className="absolute bottom-2 left-2 h-1 w-6 rounded bg-paper/60" />
          </div>
          <div className="flex h-[40%] items-center gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-full w-1.5 origin-center bg-signal [animation:beat_0.5s_ease-out_infinite]"
                style={{ animationDelay: `${-i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      );

    case "client":
      return (
        <div className="absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden bg-[#0f0f0f] px-[14%]">
          {["edit_v1.mp4", "edit_v2.mp4", "edit_final.mp4"].map((f, i) => (
            <div
              key={f}
              className={`flex items-center justify-between border px-3 py-2 [animation:version-in_5s_infinite] ${
                i === 2 ? "border-signal bg-signal/10" : "border-line bg-ink-2"
              }`}
              style={{ animationDelay: `${-3.2 + i * 0.6}s` }}
            >
              <span className="tc text-xs text-paper">{f}</span>
              {i < 2 ? (
                <span className="tc text-[0.6rem] text-mute">{i === 0 ? "3 notes" : "1 note"}</span>
              ) : (
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                  <path
                    d="M5 12.5 10 17 19 7"
                    fill="none"
                    strokeWidth="2.5"
                    strokeDasharray="24"
                    className="stroke-signal [animation:check-in_5s_infinite] [animation-delay:-1.6s]"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      );

    case "color":
      return (
        <div className="absolute inset-0 flex items-center justify-center gap-[5%] overflow-hidden bg-[#0f0f0f] px-[8%]">
          {["Lift", "Gamma", "Gain"].map((w, i) => (
            <div key={w} className="flex w-[26%] flex-col items-center gap-2">
              <div
                className="relative aspect-square w-full rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(15,15,15,1) 0 18%, rgba(15,15,15,0) 62%), conic-gradient(from 90deg, #ff4d4d, #ffd84d, #4dff88, #4dd8ff, #6b4dff, #ff4dd8, #ff4d4d)",
                  opacity: 0.85,
                }}
              >
                <span
                  className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper [animation:drift_3s_ease-in-out_infinite]"
                  style={{ animationDelay: `${-i * 0.8}s`, marginLeft: `${(i - 1) * 6}px`, marginTop: `${(1 - i) * 4}px` }}
                />
              </div>
              <span className="tc text-[0.6rem] text-mute">{w}</span>
            </div>
          ))}
        </div>
      );
  }
}
