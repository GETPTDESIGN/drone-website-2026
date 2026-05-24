"use client";

import { useState } from "react";

/* ─── Builder calculator ─── */

type BuilderFreq = "monthly" | "biweekly";

function BuilderEstimator({ onBook }: { onBook: (notes: string) => void }) {
  const [months, setMonths] = useState(6);
  const [freq, setFreq] = useState<BuilderFreq>("monthly");

  const visits = freq === "biweekly" ? months * 2 : months;
  const total = visits * 550;

  const book = () => {
    onBook(
      `Builder Estimator: $${total.toLocaleString()} (${visits} flights @ $550 each — ${freq === "biweekly" ? "bi-weekly" : "monthly"} over ${months} months).`
    );
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-xl space-y-8">
      <div className="pb-4 border-b border-zinc-100">
        <h3 className="text-xl font-serif font-bold text-brand-charcoal">
          Drone Progress Tracking for Home Builders
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Regular flyovers documenting residential construction milestones.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-7">
          {/* Duration slider */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-zinc-500 text-xs font-bold uppercase tracking-wider">
                Estimated Project Duration
              </label>
              <span className="text-sm font-bold text-brand-gold bg-brand-platinum border border-zinc-200 px-3 py-0.5 rounded">
                {months} Months
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={18}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-zinc-400 mt-1 font-mono">
              <span>3 Mo. (Fast Track)</span>
              <span>18 Mo. (Master Community)</span>
            </div>
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3">
              Flight Update Frequency
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["monthly", "biweekly"] as BuilderFreq[]).map((f) => (
                <label
                  key={f}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border-2 transition-all ${
                    freq === f
                      ? "border-brand-gold bg-brand-gold/5"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="builder-freq"
                    value={f}
                    checked={freq === f}
                    onChange={() => setFreq(f)}
                    className="accent-brand-gold"
                  />
                  <div>
                    <span className="text-xs font-bold text-brand-charcoal block">
                      {f === "monthly" ? "Once a Month" : "Every 2 Weeks"}
                    </span>
                    <span className={`text-[9px] font-mono ${freq === f ? "text-brand-gold" : "text-zinc-400"}`}>
                      {f === "monthly" ? "Standard Timeline" : "Rapid Updates"}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="bg-brand-platinum border border-zinc-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <span className="block text-zinc-400 uppercase text-[9px] tracking-widest font-bold">
              Deliverable Standard (Per Flight)
            </span>
            <ul className="text-xs text-zinc-600 space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5">📷</span>
                <span>
                  <strong>7–10 photos:</strong> Professional high-resolution aerial stills from multiple strategic angles.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5">🎬</span>
                <span>
                  <strong>2-min progress flythrough:</strong> Edited drone video displaying active development phases.
                </span>
              </li>
            </ul>
            <p className="text-[11px] text-zinc-400 leading-relaxed border-t border-zinc-200 pt-3">
              Progress updates are investor-ready visual reports confirming active milestones with capital partners.
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-baseline gap-4">
            <div>
              <span className="block text-zinc-400 text-[9px] uppercase tracking-wider font-bold">
                Progress Rate
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-3xl font-serif font-bold text-brand-charcoal">
                  ${total.toLocaleString()}
                </span>
                <span className="text-zinc-500 text-xs font-semibold">Total Est.</span>
              </div>
              <span className="text-[10px] text-brand-gold font-bold block mt-0.5">
                {visits} visits @ $550 each
              </span>
            </div>
            <a
              href="#contact"
              onClick={book}
              className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-hover text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded transition-all text-center shadow shadow-brand-gold/20"
            >
              Secure Build Rate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Commercial calculator ─── */

type Package = "drone-only" | "drone-photos" | "drone-video";
type Size = "small" | "medium" | "large";

const PRICING: Record<Package, Record<Size, number>> = {
  "drone-only": { small: 450, medium: 550, large: 650 },
  "drone-photos": { small: 850, medium: 1450, large: 1950 },
  "drone-video": { small: 1350, medium: 2250, large: 2950 },
};

const packages: { val: Package; label: string }[] = [
  { val: "drone-only", label: "Just Drone Aerials (6–8 photos)" },
  { val: "drone-photos", label: "Drone + 20 Interior Photos" },
  { val: "drone-video", label: "Drone + 20 Interior Photos + Video Walkthrough" },
];

const sizes: { val: Size; label: string; sub: string }[] = [
  { val: "small", label: "Under 20,000 SQ FT", sub: "Standard Site" },
  { val: "medium", label: "20,000 – 80,000 SQ FT", sub: "Mid-Scale Hub" },
  { val: "large", label: "Over 80,000 SQ FT", sub: "Mega Facility" },
];

function CommercialEstimator({ onBook }: { onBook: (notes: string) => void }) {
  const [pkg, setPkg] = useState<Package>("drone-photos");
  const [size, setSize] = useState<Size>("medium");
  const [twilight, setTwilight] = useState(false);
  const [staging, setStaging] = useState(false);

  const base = PRICING[pkg][size];
  const total = base + (twilight ? 200 : 0) + (staging ? 300 : 0);

  const pkgLabel = packages.find((p) => p.val === pkg)?.label ?? "";
  const sizeLabel = sizes.find((s) => s.val === size)?.label ?? "";

  const book = () => {
    onBook(
      `Commercial Estimator: $${total.toLocaleString()} — ${pkgLabel}, ${sizeLabel}${twilight ? ", + Twilight Shot" : ""}${staging ? ", + Virtual Staging" : ""}.`
    );
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-8 shadow-xl space-y-8">
      <div className="pb-4 border-b border-zinc-100">
        <h3 className="text-xl font-serif font-bold text-brand-charcoal">
          Drone &amp; Architectural Media for Commercial Listings
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          High-impact visual packages for LoopNet, Crexi, and Offering Memorandums.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          {/* Package */}
          <div>
            <label className="block text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3">
              Select Package
            </label>
            <div className="space-y-2.5">
              {packages.map((p) => (
                <label
                  key={p.val}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer border-2 transition-all ${
                    pkg === p.val
                      ? "border-brand-gold bg-brand-gold/5"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="comm-pkg"
                    value={p.val}
                    checked={pkg === p.val}
                    onChange={() => setPkg(p.val)}
                    className="accent-brand-gold"
                  />
                  <span className="text-xs font-bold text-brand-charcoal">{p.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3">
              Warehouse / Property Footprint
            </label>
            <div className="space-y-2.5">
              {sizes.map((s) => (
                <label
                  key={s.val}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer border-2 transition-all ${
                    size === s.val
                      ? "border-brand-gold bg-brand-gold/5"
                      : "border-zinc-200 bg-zinc-50 hover:border-zinc-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="comm-size"
                      value={s.val}
                      checked={size === s.val}
                      onChange={() => setSize(s.val)}
                      className="accent-brand-gold"
                    />
                    <span className="text-xs font-bold text-brand-charcoal">{s.label}</span>
                  </div>
                  <span className={`text-[9px] font-mono font-bold ${size === s.val ? "text-brand-gold" : "text-zinc-400"}`}>
                    {s.sub}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Add-ons */}
          <div>
            <label className="block text-zinc-500 text-xs font-bold uppercase tracking-wider mb-3">
              High-Value Add-Ons
            </label>
            <div className="space-y-2.5">
              <label className="flex items-start gap-3 p-3 rounded-lg cursor-pointer border border-zinc-200 bg-zinc-50 hover:border-zinc-300 transition-all">
                <input
                  type="checkbox"
                  checked={twilight}
                  onChange={(e) => setTwilight(e.target.checked)}
                  className="accent-brand-gold mt-0.5"
                />
                <div>
                  <span className="text-xs font-bold text-brand-charcoal block">
                    Twilight Exterior Sunset Shot (+$200)
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    Stunning ambient twilight imagery to maximize broker click-through rates.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3 rounded-lg cursor-pointer border border-zinc-200 bg-zinc-50 hover:border-zinc-300 transition-all">
                <input
                  type="checkbox"
                  checked={staging}
                  onChange={(e) => setStaging(e.target.checked)}
                  className="accent-brand-gold mt-0.5"
                />
                <div>
                  <span className="text-xs font-bold text-brand-charcoal block">
                    Virtual Interior Furniture Staging (+$300)
                  </span>
                  <span className="text-[10px] text-zinc-400">
                    Realistic virtual staging to show structural capacity and flow.
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="bg-brand-platinum border border-zinc-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <span className="block text-zinc-400 uppercase text-[9px] tracking-widest font-bold">
              Deliverable Standard
            </span>
            <div className="text-xs text-zinc-600 space-y-3 leading-relaxed">
              <p className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5 flex-shrink-0">📷</span>
                <span>
                  <strong>20 Interior Photos:</strong> High-impact shots of dock bays, corridors, exits, and loading areas. (Omitted on drone-only tier)
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5 flex-shrink-0">🛸</span>
                <span>
                  <strong>6–8 Drone Aerial Photos:</strong> Dynamic shots highlighting location, size, and scale from above.
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5 flex-shrink-0">🎬</span>
                <span>
                  <strong>Video Walkthrough:</strong> Engaging video showing key features and flow. (Video tier only)
                </span>
              </p>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed border-t border-zinc-200 pt-3">
              Custom packages available — fill out the form below and we&apos;ll contact you.
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row justify-between items-baseline gap-4">
            <div>
              <span className="block text-zinc-400 text-[9px] uppercase tracking-wider font-bold">
                Estimated Investment
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-3xl font-serif font-bold text-brand-charcoal">
                  ${total.toLocaleString()}
                </span>
                <span className="text-zinc-500 text-xs font-semibold">Total Est.</span>
              </div>
              <span className="text-[10px] text-brand-gold font-bold block mt-0.5">
                {pkgLabel.split("(")[0].trim()}
              </span>
            </div>
            <a
              href="#contact"
              onClick={book}
              className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-hover text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded transition-all text-center shadow shadow-brand-gold/20"
            >
              Secure Listing Rate
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Wrapper ─── */

export default function Estimators() {
  const [activeTab, setActiveTab] = useState<"builder" | "commercial">("builder");
  const [transferredNotes, setTransferredNotes] = useState("");

  const handleBook = (notes: string) => {
    setTransferredNotes(notes);
  };

  return (
    <section id="estimators" className="py-24 bg-brand-platinum border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase">
            Interactive B2B Pricing
          </span>
          <h2 className="text-4xl font-serif font-bold text-brand-charcoal">
            Transparent, Predictable Pricing
          </h2>
          <p className="text-zinc-500 font-light">
            Flat-rate structures to ensure predictable project budgets. No surprises.
          </p>

          {/* Tab switcher */}
          <div className="inline-flex p-1.5 bg-zinc-200 border border-zinc-300 rounded-xl mt-4">
            {(["builder", "commercial"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-6 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
                  activeTab === t
                    ? "bg-white text-brand-charcoal shadow-sm"
                    : "text-zinc-500 hover:text-brand-charcoal"
                }`}
              >
                {t === "builder" ? "🏗 Home Builder" : "🏢 Commercial Listing"}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {activeTab === "builder" ? (
            <BuilderEstimator onBook={handleBook} />
          ) : (
            <CommercialEstimator onBook={handleBook} />
          )}
        </div>

        {/* Transferred notes hint */}
        {transferredNotes && (
          <p className="text-center text-xs text-brand-gold mt-6 font-semibold">
            ✓ Estimate transferred to contact form below
          </p>
        )}

      </div>

      {/* Pass notes down via DOM — Contact reads from sessionStorage via custom event */}
      {transferredNotes && (
        <script
          dangerouslySetInnerHTML={{
            __html: `document.dispatchEvent(new CustomEvent('estimateTransfer', { detail: ${JSON.stringify(transferredNotes)} }))`,
          }}
        />
      )}
    </section>
  );
}
