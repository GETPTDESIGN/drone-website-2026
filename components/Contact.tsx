"use client";

import { useState, useEffect } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const assetTypes = [
  { value: "commercial", label: "Commercial Real Estate Listing" },
  { value: "residential-progress", label: "Construction Timeline Progress Tracking" },
  { value: "restaurant-retail", label: "Finished Retail / Restaurant Feature" },
];

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [fields, setFields] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    address: "",
    assetType: "commercial",
    notes: "",
  });

  useEffect(() => {
    const handler = (e: CustomEvent<string>) => {
      setFields((f) => ({ ...f, notes: e.detail }));
    };
    document.addEventListener("estimateTransfer", handler as EventListener);
    return () => document.removeEventListener("estimateTransfer", handler as EventListener);
  }, []);

  const set = (key: keyof typeof fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFields((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (res.ok) {
        setFormState("success");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const inputClass =
    "w-full bg-white border border-zinc-200 text-brand-charcoal rounded-lg p-3 text-sm focus:border-brand-gold focus:outline-none font-medium transition-colors placeholder:text-zinc-300";

  if (formState === "success") {
    return (
      <section id="contact" className="py-24 bg-white border-t border-zinc-200">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
          <div className="w-16 h-16 bg-brand-gold/10 rounded-full border border-brand-gold/30 flex items-center justify-center mx-auto text-3xl">
            ✓
          </div>
          <h2 className="text-3xl font-serif font-bold text-brand-charcoal">
            Site Inspection Slot Secured
          </h2>
          <p className="text-zinc-500 font-light leading-relaxed">
            Your inquiry has been received. A custom B2B service proposal will be assembled and sent to your inbox within 24 hours.
          </p>
          <div className="bg-brand-platinum border border-zinc-200 rounded-xl p-5 text-left text-xs font-mono space-y-1.5 shadow-inner">
            <div className="text-zinc-400 uppercase text-[9px] tracking-wider font-bold mb-2">Proposal Log</div>
            <div>STATUS: <span className="text-emerald-600 font-bold">SCHEDULED</span></div>
            <div>CLIENT: <span className="text-brand-charcoal font-bold">{fields.name.toUpperCase()}</span></div>
            <div>LOCATION: <span className="text-brand-charcoal font-bold">{fields.address.toUpperCase()}</span></div>
          </div>
          <button
            onClick={() => { setFormState("idle"); setFields({ name: "", company: "", email: "", phone: "", address: "", assetType: "commercial", notes: "" }); }}
            className="text-brand-gold font-bold text-sm uppercase tracking-wider hover:underline"
          >
            Submit Another Inquiry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-white border-t border-zinc-200 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left: context */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase">
                Arizona Operations
              </span>
              <h2 className="text-4xl font-serif font-bold text-brand-charcoal leading-tight">
                Book a Scheduled Site Fly-Over
              </h2>
              <p className="text-zinc-500 font-light leading-relaxed">
                Scheduled construction timelines for active builder sites or high-end commercial warehouse and restaurant showcases — use this form to secure your visual inspection.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: "⏱",
                  title: "Guaranteed 48-Hour Delivery",
                  body: "Next-day still proofs and fully edited progress flythroughs delivered directly to your inbox within 48 hours of flight completion.",
                },
                {
                  icon: "🦺",
                  title: "Zero-Disruption Site Capture",
                  body: "We operate safely alongside active trades and heavy machinery — zero downtime or crew distractions on your active sites.",
                },
                {
                  icon: "✈",
                  title: "FAA Part 107 Licensed",
                  body: "Full compliance with federal airspace regulations and $5M general liability insurance on every flight.",
                },
              ].map(({ icon, title, body }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="text-2xl mt-0.5">{icon}</div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-charcoal mb-1">{title}</h4>
                    <p className="text-zinc-500 text-xs leading-relaxed font-light">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Coverage area */}
            <div className="bg-brand-platinum border border-zinc-200 rounded-xl p-5">
              <div className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-3">
                Phoenix Area Coverage
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-xs text-zinc-600">
                {["Surprise & West Valley", "North Scottsdale & Carefree", "Deer Valley Enterprise Hub", "Tempe & SE Industrial Valley"].map((area) => (
                  <span key={area} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-brand-platinum border border-zinc-200 rounded-2xl p-8 shadow-lg space-y-5"
            >
              <h3 className="text-xl font-serif font-bold text-brand-charcoal">
                Valleywide Site Inspection Details
              </h3>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Full Contact Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Patricia Thornham"
                    value={fields.name}
                    onChange={set("name")}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Company / Brokerage
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Hancock Homes / Realty One Commercial"
                    value={fields.company}
                    onChange={set("company")}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={fields.email}
                    onChange={set("email")}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(602) 555-0199"
                    value={fields.phone}
                    onChange={set("phone")}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Property Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="2325 W Utopia Rd, Phoenix, AZ 85027"
                  value={fields.address}
                  onChange={set("address")}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Asset Type
                </label>
                <select
                  value={fields.assetType}
                  onChange={set("assetType")}
                  className={inputClass}
                >
                  {assetTypes.map((a) => (
                    <option key={a.value} value={a.value}>{a.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-500 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Notes &amp; Special Directives{" "}
                  <span className="text-zinc-400 normal-case font-normal">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Please highlight our Loop 101 transit exits, ceiling scale, and loading dock bays."
                  value={fields.notes}
                  onChange={set("notes")}
                  className={inputClass}
                />
              </div>

              {formState === "error" && (
                <p className="text-red-600 text-xs font-semibold">
                  Something went wrong. Please try again or email us directly at visuals@ptdesign.net.
                </p>
              )}

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="w-full bg-brand-gold hover:bg-brand-gold-hover disabled:opacity-60 text-white font-bold tracking-widest uppercase text-xs py-4 rounded-lg transition-all shadow-lg shadow-brand-gold/20"
              >
                {formState === "submitting" ? "Submitting..." : "Secure Inspection Slot"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
