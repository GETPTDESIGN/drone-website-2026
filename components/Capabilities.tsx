const pillars = [
  {
    icon: "🏗",
    tag: "Residential Home Builders",
    title: "Keep Investors Aligned with Frictionless Progress Tracking",
    body: "Remote stakeholders and capital managers demand transparent, verifiable updates. Our systemized fly-over schedules build a flawless visual audit trail over the entire lifespan of a build — providing absolute milestone verification for funding partners.",
    features: [
      { strong: "Timeline Proof:", rest: "Chronologically organized visual progress histories" },
      { strong: "Turnkey Schedule:", rest: "Reliable, recurring visits locked to project weeks" },
      { strong: "Rich Deliverables:", rest: "High-res photo sequences with professional progress reels" },
      { strong: "Zero Crew Interruption:", rest: "Safe, non-disruptive flights operating clear of active trades" },
    ],
    cta: "Estimate Progression Project Cost",
    ctaTarget: "#estimators",
    tab: "builder",
  },
  {
    icon: "🏢",
    tag: "Commercial Real Estate",
    title: "Convert Out-of-State Buyers with High-Impact Listings",
    body: "Commercial buyers evaluate warehouses, restaurants, and retail spaces remotely. We solve listing stagnation by creating immersive digital assets emphasizing physical utility — high clearance ceilings, dock door bays, transit layouts, and striking twilight hero photography.",
    features: [
      { strong: "Highlight Scale:", rest: "Emphasize high ceilings, clear spans, and dock access" },
      { strong: "Map Proximity:", rest: "Visual context showing transit corridors and freeway exits" },
      { strong: "Twilight Draw:", rest: "Stunning sunset hero visuals designed to capture LoopNet leads" },
      { strong: "Walkthrough Tours:", rest: "Fluid transitions from exterior sweeps into interior layouts" },
    ],
    cta: "Calculate Commercial Media Investment",
    ctaTarget: "#estimators",
    tab: "commercial",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="py-24 bg-white border-t border-zinc-200 relative"
    >
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase">
            B2B Core Competence
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-brand-charcoal leading-tight">
            Eliminate Investor Doubt &amp; Accelerate Transaction Speeds
          </h2>
          <p className="text-zinc-500 font-light text-lg leading-relaxed">
            Structural visual assets specifically engineered to solve complex B2B sales cycles — for builders and brokers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((p) => (
            <div
              key={p.tag}
              className="bg-brand-platinum border border-zinc-200 rounded-2xl p-10 flex flex-col justify-between hover:border-brand-gold/40 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white border border-zinc-200 rounded-xl flex items-center justify-center shadow-sm text-2xl">
                    {p.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-gold">
                    {p.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-semibold text-brand-charcoal leading-snug">
                  {p.title}
                </h3>

                <p className="text-zinc-500 leading-relaxed text-sm font-light">
                  {p.body}
                </p>

                <ul className="space-y-3 text-sm text-zinc-600">
                  {p.features.map((f) => (
                    <li key={f.strong} className="flex items-start gap-3">
                      <span className="text-brand-gold mt-0.5 flex-shrink-0">✓</span>
                      <span>
                        <strong className="text-brand-charcoal">{f.strong}</strong>{" "}
                        {f.rest}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-6 border-t border-zinc-200">
                <a
                  href={p.ctaTarget}
                  className="text-brand-gold font-bold tracking-widest uppercase text-[11px] inline-flex items-center gap-2 hover:gap-3 transition-all"
                >
                  {p.cta}
                  <span className="text-xs">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 grid grid-cols-3 md:grid-cols-3 gap-6 border border-zinc-200 rounded-2xl p-8 bg-brand-platinum">
          {[
            { val: "FAA Part 107", label: "Remote Pilot Licensed" },
            { val: "48-Hour", label: "Guaranteed Delivery" },
            { val: "$5M", label: "General Liability Covered" },
          ].map(({ val, label }) => (
            <div key={val} className="text-center">
              <div className="text-xl sm:text-2xl font-serif font-bold text-brand-charcoal">{val}</div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
