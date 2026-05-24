export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-zinc-800 py-16 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-gold rounded flex items-center justify-center">
                <span className="font-serif text-white font-bold text-base leading-none">PT</span>
              </div>
              <span className="font-serif text-lg tracking-widest text-white font-bold uppercase">
                PT <span className="text-brand-gold">Design</span>
              </span>
            </div>
            <p className="text-zinc-400 text-xs font-light leading-relaxed">
              High-end B2B aerial and architectural media for Phoenix-area home builders and commercial real estate professionals.
            </p>
            <div className="text-brand-gold text-xs font-semibold">
              ✈ FAA Remote Pilot License #4592309
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h5 className="text-white font-bold uppercase text-[10px] tracking-widest">
              Service Profiles
            </h5>
            <ul className="space-y-2 text-xs">
              {[
                "Construction Progress Tracking",
                "Residential Builder Milestone Timelines",
                "Industrial & Warehouse Elevations",
                "Finished Retail & Restaurant Showcase",
              ].map((s) => (
                <li key={s}>
                  <a href="#capabilities" className="hover:text-brand-gold transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage */}
          <div className="space-y-4">
            <h5 className="text-white font-bold uppercase text-[10px] tracking-widest">
              Phoenix Area Coverage
            </h5>
            <ul className="space-y-2 text-xs">
              {[
                "Surprise & West Valley",
                "North Scottsdale & Carefree",
                "Deer Valley Enterprise Hub",
                "Tempe & SE Industrial Valley",
              ].map((a) => (
                <li key={a} className="text-zinc-500">{a}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h5 className="text-white font-bold uppercase text-[10px] tracking-widest">
              Contact &amp; Inquiries
            </h5>
            <p className="text-xs font-light text-zinc-500 leading-relaxed">
              Inquiries generate a formal, scannable B2B Site Service Proposal for compliance records.
            </p>
            <div className="space-y-1 text-xs">
              <div>
                Email:{" "}
                <a
                  href="mailto:visuals@ptdesign.net"
                  className="text-brand-gold hover:underline"
                >
                  visuals@ptdesign.net
                </a>
              </div>
              <div>
                <span className="text-zinc-500">Metro Phoenix, Arizona</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
          <p>&copy; 2026 PT Design Media. All rights reserved. Valleywide Operational Services.</p>
          <span>Licensed &bull; Insured &bull; FAA Part 107 Certified</span>
        </div>

      </div>
    </footer>
  );
}
