"use client";

import { useState } from "react";

const audiences = {
  builders: {
    headline: (
      <>
        High-Impact Visual Assets for Arizona{" "}
        <span className="text-brand-gold">Home Builders</span>
      </>
    ),
    sub: "Precise chronological construction progress tracking and visual milestone documentation for production builders — keeping investors and stakeholders aligned.",
    previewTitle: "Hancock Homes — Phase IV",
    previewTag: "Milestone Tracking Active",
    tagColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
    deliverable: "12-Week Timelapsed Map Suite",
    location: "Surprise, Arizona",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    hud: (
      <>
        <span className="absolute top-2 left-3 text-[9px] font-mono text-brand-gold bg-black/60 px-2 py-0.5 rounded">
          ALT: 180 FT
        </span>
        <span className="absolute top-2 right-3 text-[9px] font-mono text-brand-gold bg-black/60 px-2 py-0.5 rounded">
          HDG: 240° SW
        </span>
        <span className="absolute bottom-2 left-3 text-[9px] font-mono text-brand-gold bg-black/60 px-2 py-0.5 rounded">
          PHX / 33.4484° N
        </span>
      </>
    ),
  },
  brokers: {
    headline: (
      <>
        Premium Architectural Media for{" "}
        <span className="text-brand-gold">Commercial Listings</span>
      </>
    ),
    sub: "Cinematic aerial overviews and detailed interior tours engineered to fulfill Offering Memorandums and convert remote executive buyers.",
    previewTitle: "Loop 101 Logistics Hub",
    previewTag: "Listing Live",
    tagColor: "text-amber-600 bg-amber-50 border-amber-200",
    deliverable: "HDR Interior & Aerial Suite",
    location: "Deer Valley, Arizona",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
    hud: (
      <>
        <span className="absolute top-2 left-3 bg-brand-gold text-white text-[8px] font-bold px-2 py-0.5 rounded">
          36&apos; CEILING CONFIRMED
        </span>
        <span className="absolute bottom-2 right-3 bg-black/60 text-zinc-100 text-[8px] font-mono px-2 py-0.5 rounded">
          DOCK ACCESS CORRIDORS
        </span>
      </>
    ),
  },
};

export default function Hero() {
  const [active, setActive] = useState<"builders" | "brokers">("builders");
  const data = audiences[active];

  return (
    <section className="relative min-h-[90vh] flex items-center bg-brand-platinum overflow-hidden">
      {/* Background drone video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
        aria-hidden
      >
        {/* Replace with your own drone footage. Free source: pexels.com/search/videos/aerial+drone */}
        <source
          src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27d2ad30283c75e6d0d29b28b6d76a21876a4df&profile_id=164&oauth2_token_id=57447761"
          type="video/mp4"
        />
      </video>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #D4D4D8 1px, transparent 1px), linear-gradient(to bottom, #D4D4D8 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, black 60%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left: copy */}
          <div className="lg:col-span-7 space-y-7">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 bg-white/90 border border-zinc-200 px-4 py-1.5 rounded-full text-xs text-zinc-600 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-brand-gold hud-blink" />
              Now Booking Q3 2026 Valleywide Projects
            </div>

            {/* Audience toggle */}
            <div className="inline-flex p-1 bg-zinc-200 border border-zinc-300 rounded-lg shadow-inner">
              {(["builders", "brokers"] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => setActive(a)}
                  className={`px-5 py-2 rounded-md text-[11px] font-bold uppercase tracking-widest transition-all duration-200 ${
                    active === a
                      ? "bg-white text-brand-charcoal shadow-sm"
                      : "text-zinc-500 hover:text-brand-charcoal"
                  }`}
                >
                  {a === "builders" ? "Home Builders" : "Commercial RE"}
                </button>
              ))}
            </div>

            <h1 className="text-5xl sm:text-6xl font-serif font-bold tracking-tight text-brand-charcoal leading-[1.05]">
              {data.headline}
            </h1>

            <p className="text-zinc-500 text-lg font-light max-w-xl leading-relaxed">
              {data.sub}
            </p>

            {/* Stats row */}
            <div className="flex gap-8 pt-2">
              {[
                { val: "48hr", label: "Delivery Guarantee" },
                { val: "FAA", label: "Part 107 Licensed" },
                { val: "$5M", label: "Liability Insured" },
              ].map(({ val, label }) => (
                <div key={val}>
                  <div className="text-2xl font-serif font-bold text-brand-charcoal">{val}</div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-hover text-white font-bold text-sm uppercase tracking-widest py-4 px-8 rounded transition-all duration-200 shadow-lg"
              >
                Schedule Site Visit
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 border-2 border-zinc-300 text-zinc-600 hover:border-brand-gold hover:text-brand-gold font-bold text-sm uppercase tracking-widest py-4 px-8 rounded transition-all duration-200"
              >
                View Capabilities
              </a>
            </div>
          </div>

          {/* Right: preview card */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur border border-zinc-200 p-5 rounded-2xl shadow-2xl">
              {/* Card header */}
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-zinc-100">
                <div>
                  <span className="text-[10px] uppercase text-brand-gold tracking-widest font-bold block mb-0.5">
                    Featured Project
                  </span>
                  <h3 className="font-serif text-lg text-brand-charcoal font-semibold leading-snug">
                    {data.previewTitle}
                  </h3>
                </div>
                <span
                  className={`text-[10px] border px-2.5 py-1 rounded font-bold ${data.tagColor}`}
                >
                  {data.previewTag}
                </span>
              </div>

              {/* Image with HUD overlay */}
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-zinc-100 group">
                <img
                  src={data.image}
                  alt={data.previewTitle}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                {/* HUD frame */}
                <div className="absolute inset-3 border border-dashed border-white/30 rounded-lg pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-brand-gold rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-brand-gold rounded-full hud-blink" />
                  </div>
                  {data.hud}
                </div>
              </div>

              {/* Meta footer */}
              <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="block text-zinc-400 uppercase text-[9px] tracking-widest font-bold mb-0.5">
                    Deliverable
                  </span>
                  <span className="text-zinc-700 font-semibold">{data.deliverable}</span>
                </div>
                <div>
                  <span className="block text-zinc-400 uppercase text-[9px] tracking-widest font-bold mb-0.5">
                    Location
                  </span>
                  <span className="text-zinc-700 font-semibold">{data.location}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
