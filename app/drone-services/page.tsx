import type { Metadata } from "next";
import {
  CtaBand,
  Deliverables,
  Eyebrow,
  MediaSlot,
  PageIntro,
  Section,
  Steps,
} from "@/components/ui";
import {
  marketRanges,
  priceFactors,
  safety,
  services,
  usage,
  videoOffer,
} from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Drone Photography & Aerial Video Services in Phoenix",
  description:
    "Drone photography and 4K aerial video for architects, builders and developers in Phoenix, AZ: construction progress, building exteriors, HOA communities, signage, roofs, land and lots. FAA Part 107 certified.",
  alternates: { canonical: "/drone-services" },
};

export default function DroneServices() {
  return (
    <>
      <Section>
        <PageIntro eyebrow="Drone services" title="Drone photo and video, planned around your project." small>
          <p>
            Aerial photography and video for architects, builders and developers in the{" "}
            {site.areaServed}. {videoOffer}
          </p>
        </PageIntro>
      </Section>

      <Section>
        <div className="space-y-16">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className={`grid scroll-mt-24 items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <MediaSlot label={`${s.title} example`} folder={s.mediaFolder} className="aspect-[16/10]" />
              <div className="space-y-4">
                <h2 className="section-title">{s.title}</h2>
                {s.detail.map((p) => (
                  <p key={p} className="leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="charcoal">
        <div className="max-w-2xl space-y-4">
          <Eyebrow light>Air and ground</Eyebrow>
          <h2 className="section-title">Add ground-level photos to the same visit.</h2>
          <p className="leading-relaxed text-white/80">
            I&apos;m an architectural photographer first. I can photograph interiors, exteriors and
            construction stills on the same trip as your drone flight.
          </p>
        </div>
      </Section>

      <Section>
        <div className="max-w-2xl space-y-4">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="section-title">Simple, and done together.</h2>
        </div>
        <div className="mt-12">
          <Steps />
        </div>
        <div className="mt-16 space-y-6">
          <h3 className="text-2xl font-bold">What you receive</h3>
          <Deliverables />
        </div>
      </Section>

      <Section tone="charcoal">
        <div className="max-w-2xl space-y-4">
          <Eyebrow light>Licensing and safety</Eyebrow>
          <p className="text-lg text-white/80">
            FAA Part 107 certified since {site.faaSince}. The pilot certificate is available on
            request, and a certificate of insurance can be provided for your project.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {safety.map((s) => (
            <div key={s.title} className=" border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-sun">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/80">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="section-title">Every project is quoted individually.</h2>
            <p className="leading-relaxed text-muted">
              Each quote is based on your project and what you need from it. What affects the
              price:
            </p>
            <ul className="space-y-2">
              {priceFactors.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="font-bold text-red">→</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 border border-line bg-mist p-6 sm:p-8">
            <h3 className="text-lg font-bold">Typical Phoenix-area market prices (2026)</h3>
            <table className="w-full text-left">
              <tbody className="divide-y divide-line">
                {marketRanges.map((r) => (
                  <tr key={r.service}>
                    <th scope="row" className="py-3 pr-4 font-normal">
                      {r.service}
                    </th>
                    <td className="whitespace-nowrap py-3 text-right font-bold">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm text-muted">
              These are general ranges from published Phoenix-area prices, shown for reference. They
              are not my quote. Repeat flights, like monthly construction progress, cost less per
              visit.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="charcoal">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <Eyebrow light>Usage rights</Eyebrow>
            <h2 className="section-title">Using your photos and video.</h2>
            <p className="leading-relaxed text-white/80">{usage}</p>
          </div>
          <div className="space-y-4">
            <Eyebrow light>Service area</Eyebrow>
            <h2 className="section-title">Where I fly.</h2>
            <p className="leading-relaxed text-white/80">{site.areaServedDetail}</p>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
