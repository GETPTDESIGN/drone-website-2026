"use client";

import { useState } from "react";

type Category = "all" | "warehouse" | "finished" | "progress";

const items = [
  {
    cat: "warehouse" as Category,
    badge: "36′ Warehouse Elevation",
    label: "Industrial Logistics",
    title: "Valley Commerce Logistics Center",
    desc: "Custom OM schematic showing 36′ height clearances, grade loading docks, and spatial infrastructure overlays.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    cat: "finished" as Category,
    badge: "Architectural Interior Tour",
    label: "Finished Commercial",
    title: "Tinto Brass Bistro & Bar",
    desc: "High-end interior lighting study of a modern restaurant in North Scottsdale, maximizing elegant shadow play and symmetry.",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  },
  {
    cat: "progress" as Category,
    badge: "Builder Milestone Timeline",
    label: "Home Builder Progress",
    title: "Hancock Homes Master Phase V",
    desc: "Comprehensive orthomosaic progression grid showing framing and site milestones across multiple active residential lots.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    cat: "finished" as Category,
    badge: "Interior Corporate Tour",
    label: "Finished Commercial",
    title: "Skye Ridge Corporate Plaza",
    desc: "Wide-angle architectural shoot showcasing pristine design elements, reflection symmetry, and corporate lounge setups.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
  {
    cat: "warehouse" as Category,
    badge: "Transit Corridor Overview",
    label: "Industrial Logistics",
    title: "101 Logistics Gateway Depot",
    desc: "Custom dusk master shoot illustrating highway access proximity corridors and staging layouts to optimize remote broker evaluations.",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
  },
  {
    cat: "progress" as Category,
    badge: "Site Excavation Phase",
    label: "Home Builder Progress",
    title: "Hancock Westside Grading Project",
    desc: "Precision top-down grading survey overlay detailing finished trench boundaries and concrete prep lines prior to pouring slabs.",
    img: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
  },
];

const filters: { val: Category; label: string }[] = [
  { val: "all", label: "All Visuals" },
  { val: "warehouse", label: "Industrial & Warehouse" },
  { val: "finished", label: "Retail & Restaurants" },
  { val: "progress", label: "Builder Progress" },
];

export default function Portfolio() {
  const [active, setActive] = useState<Category>("all");

  const visible = active === "all" ? items : items.filter((i) => i.cat === active);

  return (
    <section id="portfolio" className="py-24 bg-brand-platinum border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="space-y-3">
            <span className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase">
              Visual Proof
            </span>
            <h2 className="text-4xl font-serif font-bold text-brand-charcoal">
              Accelerating Inspections &amp; Leases Valleywide
            </h2>
            <p className="text-zinc-500 font-light max-w-lg">
              High-resolution visual deliverables engineered to keep investments moving and listings flying.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-zinc-200 border border-zinc-300 rounded-xl shadow-inner">
            {filters.map((f) => (
              <button
                key={f.val}
                onClick={() => setActive(f.val)}
                className={`px-4 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${
                  active === f.val
                    ? "bg-brand-gold text-white shadow-sm"
                    : "text-zinc-500 hover:text-brand-charcoal"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden group hover:border-brand-gold/40 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-[9px] uppercase tracking-wider text-brand-gold border border-zinc-200 px-2 py-1 rounded font-bold shadow-sm">
                  {item.badge}
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <span className="text-zinc-400 uppercase text-[9px] tracking-widest font-bold block">
                  {item.label}
                </span>
                <h4 className="font-serif text-lg text-brand-charcoal font-semibold group-hover:text-brand-gold transition-colors">
                  {item.title}
                </h4>
                <p className="text-zinc-500 text-xs font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
