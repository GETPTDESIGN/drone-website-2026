import Image from "next/image";
import {
  ButtonLink,
  Deliverables,
  Eyebrow,
  FaqList,
  MediaSlot,
  Photo,
  Section,
  Steps,
  Todo,
  TrustStrip,
} from "@/components/ui";
import { AboutIntro, Credentials, QuoteSection } from "@/components/sections";
import {
  faqs,
  groundPhotos,
  marketRanges,
  priceFactors,
  safety,
  services,
  usage,
  videoOffer,
} from "@/lib/content";
import { site } from "@/lib/site";

const homeFaqs = faqs.filter((f) =>
  [
    "Are you a licensed drone pilot?",
    "How much does drone photography cost in Phoenix?",
    "Can you fly near Phoenix Sky Harbor or other airports?",
    "What do I receive, and how fast?",
  ].includes(f.q),
);

const droneProjects = [
  { label: "Construction progress series", folder: "construction-progress", video: false },
  { label: "Finished community overview", folder: "finished-communities", video: false },
  { label: "Edited 2-minute aerial video", folder: "video", video: true },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="/hero/phoenix-sunset-ai-3.jpg"
          alt="Aerial view of downtown Phoenix at dusk"
          fill
          preload
          sizes="100vw"
          className="-z-30 object-cover"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero/phoenix-sunset-ai-3.jpg"
          aria-hidden
          className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
        >
          <source src="/hero/phoenix-flythrough.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/10" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <div className="max-w-2xl space-y-6">
            <Eyebrow light>PT Design · Phoenix, Arizona</Eyebrow>
            <h1 className="page-title">
              Drone photography and video from <span className="text-sun">a real photographer.</span>
            </h1>
            <p className="text-lg leading-relaxed text-white/85">
              {`${site.owner} of PT Design has photographed architecture, interiors and construction across Arizona for more than 15 years. Aerial photos and video, composed with a photographer's eye, from someone you can actually talk to.`}
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/#quote">Request a quote →</ButtonLink>
              <ButtonLink href="/#services" variant="outline">
                See drone services
              </ButtonLink>
            </div>
            <TrustStrip light />
          </div>
        </div>
      </section>

      <Section id="services">
        <div className="max-w-2xl space-y-4">
          <Eyebrow>Drone services</Eyebrow>
          <h2 className="section-title">Aerial photos and video, start to finish.</h2>
          <p className="text-lg text-muted">
            For architects, builders and developers in the {site.areaServed}. {videoOffer}
          </p>
        </div>
        <div className="mt-16 space-y-16">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              <MediaSlot label={`${s.title} example`} folder={s.mediaFolder} className="aspect-[16/10]" />
              <div className="space-y-4">
                <h3 className="section-title">{s.title}</h3>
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
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <Eyebrow light>Why a photographer</Eyebrow>
            <h2 className="section-title">Composition is what you&apos;re paying for.</h2>
            <p className="text-lg leading-relaxed text-white/80">
              Anyone can put a drone in the air. I frame aerial shots the way I frame buildings, with
              clean lines, good light and a cinematic eye. I work with architects, interior designers
              and construction teams, so I know how the images will be used.
            </p>
            <p className="text-lg leading-relaxed text-white/80">
              Need more than aerials? I can photograph interiors, exteriors and construction stills
              on the same visit.
            </p>
            <div className="pt-2">
              <ButtonLink href="/#portfolio" variant="outline">
                View the portfolio →
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Photo {...groundPhotos[0]} className="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <Photo {...groundPhotos[1]} sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo {...groundPhotos[2]} sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </div>
      </Section>

      <Section id="how-it-works">
        <div className="max-w-2xl space-y-4">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="section-title">From first message to finished files.</h2>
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
            <div key={s.title} className="border border-white/15 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-sun">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/80">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="pricing">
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
        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-2">
          <div className="space-y-4">
            <Eyebrow>Usage rights</Eyebrow>
            <h3 className="section-title">Using your photos and video.</h3>
            <p className="leading-relaxed text-muted">{usage}</p>
          </div>
          <div className="space-y-4">
            <Eyebrow>Service area</Eyebrow>
            <h3 className="section-title">Where I fly.</h3>
            <p className="leading-relaxed text-muted">{site.areaServedDetail}</p>
          </div>
        </div>
      </Section>

      <div id="portfolio">
        <Section tone="charcoal">
          <div className="mb-10 space-y-3">
            <Eyebrow light>Portfolio</Eyebrow>
            <h2 className="section-title">Aerial work, seen from above.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {droneProjects.map((p, i) => (
              <article key={p.label} className={i === 0 ? "md:col-span-2" : ""}>
                <MediaSlot
                  label={p.label}
                  folder={p.folder}
                  video={p.video}
                  className={i === 0 ? "aspect-[21/9]" : "aspect-[16/10]"}
                />
                <h3 className="mt-4 text-lg font-bold">
                  <Todo>Project name</Todo>
                </h3>
                <p className="mt-1 text-sm text-white/70">
                  <Todo>Type, city, and one or two sentences about what you shot and why</Todo>
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section>
          <div className="mb-10 max-w-2xl space-y-3">
            <h2 className="section-title">The photographer behind the drone.</h2>
            <p className="text-lg text-muted">
              Architecture, interiors, hospitality and commercial spaces across Arizona.{" "}
              <a href={site.photographyUrl} className="font-bold text-red underline underline-offset-4">
                See the full photography portfolio →
              </a>
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groundPhotos.map((p) => (
              <Photo key={p.src} {...p} />
            ))}
          </div>
        </Section>
      </div>

      <AboutIntro id="about" />
      <Credentials />

      <Section tone="charcoal" id="faq">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <Eyebrow light>Common questions</Eyebrow>
            <h2 className="section-title">Before you hire a drone pilot.</h2>
            <div className="pt-2">
              <ButtonLink href="/faq" variant="outline">
                All questions →
              </ButtonLink>
            </div>
          </div>
          <FaqList items={homeFaqs} dark />
        </div>
      </Section>

      <QuoteSection id="quote" />
    </>
  );
}
