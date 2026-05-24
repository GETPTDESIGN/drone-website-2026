const testimonials = [
  {
    initials: "IM",
    quote:
      "PT Design has provided the City of Avondale with top notch photography for several years. We appreciate the great communication, high quality of photos, and ease of downloading photos... Her attention to detail always exceeded our expectations.",
    name: "Ingrid Melle, CPM",
    company: "City of Avondale",
  },
  {
    initials: "KM",
    quote:
      "I have worked with Patricia on several jobs — she views your room through your eyes and then expands on it for the finished product. The end results are just what you will be looking for.",
    name: "Karen Mandarino, IFDA",
    company: "Bella More Interior Design",
  },
  {
    initials: "EG",
    quote:
      "Patricia is fantastic at her craft! She has been exceptional at communication and professionalism. Our company needed both headshots and team photos, and the quality of the pictures came out perfect.",
    name: "Eric Gomez",
    company: "CEO, SG Wealth Managers",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-white border-t border-zinc-200 relative overflow-hidden"
    >
      {/* Decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.025]"
        aria-hidden
      >
        <span className="font-serif text-[18vw] font-bold text-brand-charcoal leading-none whitespace-nowrap">
          Trusted
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-brand-gold text-[11px] font-bold tracking-[0.3em] uppercase">
            Industry Endorsements
          </span>
          <h2 className="text-4xl font-serif font-bold text-brand-charcoal">
            Trusted by Valley Builders &amp; Commercial Brokers
          </h2>
          <p className="text-zinc-500 font-light">
            Direct feedback from Phoenix commercial leaders who trust PT Design Media.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-brand-platinum border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between hover:border-brand-gold/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="text-brand-gold text-5xl font-serif leading-none mb-4 select-none">&ldquo;</div>

              <p className="text-zinc-600 font-light italic text-sm leading-relaxed flex-1">
                {t.quote}
              </p>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-zinc-200">
                <div className="w-10 h-10 rounded-full bg-brand-gold/15 border border-brand-gold/20 flex items-center justify-center text-brand-gold font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold text-brand-charcoal">{t.name}</div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
                    {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
