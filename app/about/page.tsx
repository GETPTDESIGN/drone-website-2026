import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, Eyebrow, Photo, Section } from "@/components/ui";
import { groundPhotos } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Patricia Thornham, Phoenix Drone Pilot & Photographer",
  description:
    "Patricia Thornham is a Phoenix architectural photographer with 15+ years of experience and an FAA Part 107 certified drone pilot since 2017.",
  alternates: { canonical: "/about" },
};

const credentials = [
  `FAA Part 107 certified remote pilot since ${site.faaSince}. Certificate available on request.`,
  "Drone liability insurance. Certificate of insurance available for your project.",
  `${site.yearsPhotographing} years as a professional photographer specializing in architecture.`,
];

export default function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#202020] text-white">
        <Image src="/brand/about-bg.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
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
            <h1 className="font-display text-[35px] font-thin uppercase leading-none tracking-[1.6px] text-[#cbc9c9]">
              About
            </h1>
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

      <Section tone="charcoal">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <h2 className="section-title">Composition first.</h2>
            <p className="leading-relaxed text-white/80">
              What a professional photographer brings to drone work is composition. I frame aerial
              shots the way I frame buildings: clean lines, good light and a cinematic eye. The
              result is footage and stills that look intentional, not just high up.
            </p>
            <p className="leading-relaxed text-white/80">
              Because I work with architects, designers and builders, I think about how the images
              will be used, not only how they&apos;re captured.
            </p>
          </div>
          <Photo {...groundPhotos[3]} className="aspect-[4/3]" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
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
      </Section>

      <CtaBand />
    </>
  );
}
