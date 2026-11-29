import type { Metadata } from "next";
import { CtaBand, Eyebrow, MediaSlot, PageIntro, Photo, Section, Todo } from "@/components/ui";
import { groundPhotos } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Drone & Architectural Photography Portfolio",
  description:
    "Aerial drone photos and video of construction progress and finished communities in Phoenix, plus 15+ years of architectural photography by Patricia Thornham.",
  alternates: { canonical: "/portfolio" },
};

const droneProjects = [
  { label: "Construction progress series", folder: "construction-progress", video: false },
  { label: "Finished community overview", folder: "finished-communities", video: false },
  { label: "Edited 2-minute aerial video", folder: "video", video: true },
  { label: "Construction stills", folder: "construction-progress", video: false },
  { label: "Property exterior aerial", folder: "property-exteriors", video: false },
  { label: "Business or signage aerial", folder: "businesses-and-signage", video: false },
];

export default function Portfolio() {
  return (
    <>
      <Section>
        <PageIntro eyebrow="Portfolio" title="Aerial work, seen from above." small>
          <p>
            Drone photos and video of construction sites, communities and properties around Phoenix,
            alongside more than 15 years of architectural photography.
          </p>
        </PageIntro>
      </Section>

      <Section tone="charcoal">
        <div className="mb-10 space-y-3">
          <Eyebrow light>Drone work</Eyebrow>
          <h2 className="section-title">Aerial projects</h2>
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

      <CtaBand />
    </>
  );
}
