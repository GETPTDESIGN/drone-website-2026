import Image from "next/image";
import { ContactValue, Eyebrow, Photo } from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

type Heading = "h1" | "h2";

export function AboutIntro({ id }: { id?: string }) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-[#202020] text-white">
      <Image src="/brand/about-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-28 sm:flex-row sm:items-start sm:gap-11 sm:px-6 sm:py-40">
        <Image
          src="/brand/patricia-headshot.webp"
          alt="Patricia Thornham, photographer and drone pilot"
          width={144}
          height={202}
          className="h-[202px] w-[144px] shrink-0 object-cover"
        />
        <div className="space-y-6">
          <h2 className="font-display text-[35px] font-thin uppercase leading-none tracking-[1.6px] text-[#cbc9c9]">
            About
          </h2>
          <p className="text-lg font-bold">PT DESIGN</p>
          <p className="text-lg leading-8">
            I&apos;m Patricia Thornham, the photographer behind PT Design in Phoenix, Arizona. For
            more than 15 years I&apos;ve specialized in architecture, working with interior
            designers, architects and construction teams.
          </p>
          <p className="text-lg leading-8">
            I run a client-friendly, service-oriented business. You deal with me directly, from the
            first message to the final files.
          </p>
        </div>
      </div>
    </section>
  );
}

const credentials = [
  `FAA Part 107 certified remote pilot since ${site.faaSince}. Certificate available on request.`,
  "Drone liability insurance. Certificate of insurance available for your project.",
  `${site.yearsPhotographing} years as a professional photographer specializing in architecture.`,
];

export function Credentials() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div className="space-y-5">
          <Eyebrow>Credentials</Eyebrow>
          <h2 className="section-title">Licensed and insured.</h2>
          <ul className="space-y-3">
            {credentials.map((c) => (
              <li key={c} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="font-bold text-red">✓</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <Photo
          src="/brand/credentials-drone-air3s.jpg"
          alt="Illustration of a DJI Air 3S drone over a Phoenix construction site at sunset"
          caption="Illustration"
          className="aspect-[4/3]"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </section>
  );
}

const helpful = [
  "A short description of the project",
  "The address or location",
  "Photos, video or both",
  "A one-time shoot, or repeat flights",
  "Your deadline, if you have one",
];

// Banner and form styled after the Quote Request page on photo.ptdesign.net.
export function QuoteSection({ id, heading: H = "h2" }: { id?: string; heading?: Heading }) {
  return (
    <div id={id}>
      <section className="relative isolate overflow-hidden bg-[#202020]">
        <Image src="/brand/about-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/35" />
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-16 sm:gap-6 sm:px-6 sm:py-20">
          <span aria-hidden className="h-px flex-1 bg-white/70" />
          <H className="font-display text-[34px] font-bold uppercase leading-none tracking-[1.9px] text-white sm:text-[61px]">
            Quote Request
          </H>
          <span aria-hidden className="h-px flex-1 bg-white/70" />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <aside className="space-y-8 text-[15px] leading-[26px] text-[#727982]">
            <div
              aria-hidden
              className="h-6 w-full max-w-[340px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(115deg, transparent 0 9px, #252930 9px 10.5px, transparent 10.5px 13px)",
              }}
            />
            <div className="space-y-4">
              <h3 className="font-display text-[25px] uppercase text-[#252930]">General inquiries</h3>
              <p className="italic">
                Tell me what you&apos;d like photographed or filmed from the air, and where. I check
                the location&apos;s airspace and reply within 24 hours, then we talk through what you
                need before I send a quote.
              </p>
            </div>

            <dl className="space-y-3">
              {[
                ["Email", <ContactValue key="e" kind="email" />],
                ["Phone", <ContactValue key="p" kind="phone" />],
                ["Area served", site.areaServed],
                ["Studio", `${site.city}, Arizona`],
              ].map(([label, value]) => (
                <div key={String(label)}>
                  <dt className="font-display text-xs uppercase tracking-[2px] text-[#252930]">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-2">
              <h3 className="font-display text-xs uppercase tracking-[2px] text-[#252930]">Helpful to include</h3>
              <ul className="list-inside list-disc">
                {helpful.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <p>
              Looking for commercial photography?{" "}
              <a href={site.photographyUrl} className="text-pink underline-offset-4 hover:underline">
                Visit photo.ptdesign.net
              </a>
            </p>
          </aside>

          <QuoteForm />
        </div>
      </section>
    </div>
  );
}
