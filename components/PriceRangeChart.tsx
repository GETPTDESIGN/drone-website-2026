import { marketRanges } from "@/lib/content";

const SCALE_MAX = 1600;
const TICKS = [0, 500, 1000, 1500];
const PINK = "#e6105c"; // validated against the #252930 card surface (dataviz validator, dark mode)

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const pct = (n: number) => `${(n / SCALE_MAX) * 100}%`;

export function DroneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="18" y="18" width="12" height="12" />
      <path d="M18 18 11 11M30 18l7-7M18 30l-7 7M30 30l7 7" />
      <circle cx="9" cy="9" r="6" />
      <circle cx="39" cy="9" r="6" />
      <circle cx="9" cy="39" r="6" />
      <circle cx="39" cy="39" r="6" />
      <path d="M4 9h10M34 9h10M4 39h10M34 39h10" />
      <circle cx="24" cy="24" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Range chart: one bar per service spanning its low–high market price on a shared $0–$1,600 scale.
// Every range is direct-labeled, so hover only emphasizes the row instead of repeating it in a tooltip.
export default function PriceRangeChart() {
  return (
    <figure className="relative overflow-hidden bg-[#252930] p-6 text-white sm:p-8">
      <DroneIcon className="pointer-events-none absolute -bottom-10 -right-10 h-52 w-52 text-white/[0.05]" />

      <figcaption className="relative flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-pink">
          <DroneIcon className="h-8 w-8 text-pink" />
        </span>
        <span className="font-display text-sm font-medium uppercase leading-snug tracking-[1.5px]">
          Typical Phoenix-area
          <br />
          market prices (2026)
        </span>
      </figcaption>

      <div className="relative mt-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {TICKS.map((t) => (
            <span key={t} className="absolute inset-y-0 w-px bg-white/10" style={{ left: pct(t) }} />
          ))}
        </div>

        <ul className="relative space-y-6">
          {marketRanges.map((r) => {
            const label = `${money(r.min)} – ${money(r.max)}`;
            return (
              <li key={r.service} tabIndex={0} className="group relative outline-none">
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-white/80 transition-colors group-hover:text-white group-focus-visible:text-white">
                    {r.service}
                  </span>
                  <span className="whitespace-nowrap font-bold">{label}</span>
                </div>
                <div className="relative mt-2 h-6">
                  <span aria-hidden className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15" />
                  <span
                    aria-hidden
                    className="absolute top-1/2 h-2.5 -translate-y-1/2 transition-[height] group-hover:h-3.5 group-focus-visible:h-3.5"
                    style={{ left: pct(r.min), width: pct(r.max - r.min), backgroundColor: PINK }}
                  />
                  {[r.min, r.max].map((v) => (
                    <span
                      key={v}
                      aria-hidden
                      className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 border-2 border-[#252930] bg-white"
                      style={{ left: pct(v) }}
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div aria-hidden className="relative mt-3 h-4 text-[11px] text-white/50">
          {TICKS.map((t) => (
            <span
              key={t}
              className={`absolute ${t === 0 ? "" : t === TICKS[TICKS.length - 1] ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: pct(t) }}
            >
              {money(t)}
            </span>
          ))}
        </div>
      </div>

      <p className="relative mt-8 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/60">
        General ranges from published Phoenix-area prices, shown for reference, not a quote.{" "}
        <span className="text-white">Repeat flights, like monthly construction progress, cost less per visit.</span>
      </p>
    </figure>
  );
}
