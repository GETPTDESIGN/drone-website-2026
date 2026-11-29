import type { Metadata } from "next";
import Image from "next/image";
import { ContactValue } from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Drone Photography Quote in Phoenix",
  description:
    "Request a quote for drone photography or aerial video in Phoenix and Maricopa County. Send the project description, location and the files you need. Reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

const helpful = [
  "A short description of the project",
  "The address or location",
  "Photos, video or both",
  "A one-time shoot, or repeat flights",
  "Your deadline, if you have one",
];

export default function Contact() {
  return (
    <>
      {/* Banner styled after the Quote Request page on photo.ptdesign.net */}
      <section className="relative isolate overflow-hidden bg-[#202020]">
        <Image src="/brand/about-bg.jpg" alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/35" />
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-16 sm:gap-6 sm:px-6 sm:py-20">
          <span aria-hidden className="h-px flex-1 bg-white/70" />
          <h1 className="font-display text-[34px] font-bold uppercase leading-none tracking-[1.9px] text-white sm:text-[61px]">
            Quote Request
          </h1>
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
              <h2 className="font-display text-[25px] uppercase text-[#252930]">General inquiries</h2>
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
              <h2 className="font-display text-xs uppercase tracking-[2px] text-[#252930]">Helpful to include</h2>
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
    </>
  );
}
