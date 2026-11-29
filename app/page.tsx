import Image from "next/image";
import Link from "next/link";
import {
  ButtonLink,
  CtaBand,
  Deliverables,
  Eyebrow,
  FaqList,
  MediaSlot,
  Photo,
  Section,
  Steps,
  TrustStrip,
} from "@/components/ui";
import { faqs, groundPhotos, services, videoOffer } from "@/lib/content";
import { site } from "@/lib/site";

const homeFaqs = faqs.filter((f) =>
  [
    "Are you a licensed drone pilot?",
    "How much does drone photography cost in Phoenix?",
    "Can you fly near Phoenix Sky Harbor or other airports?",
    "What do I receive, and how fast?",
  ].includes(f.q),
);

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
              <ButtonLink href="/contact">Request a quote →</ButtonLink>
              <ButtonLink href="/drone-services" variant="outline">
                See drone services
              </ButtonLink>
            </div>
            <TrustStrip light />
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-2xl space-y-4">
          <h2 className="section-title">Aerial photos and video, start to finish.</h2>
          <p className="text-lg text-muted">{videoOffer}</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/drone-services#${s.slug}`}
              className="group overflow-hidden border border-line bg-white transition-shadow hover:shadow-lg"
            >
              <MediaSlot label={s.title} folder={s.mediaFolder} className="aspect-[16/10] rounded-none border-0 border-b-2" />
              <div className="p-5">
                <h3 className="text-lg font-bold group-hover:text-red">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.short}</p>
              </div>
            </Link>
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
              <ButtonLink href="/portfolio" variant="outline">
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

      <Section>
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

      <CtaBand />
    </>
  );
}
