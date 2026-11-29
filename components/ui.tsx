import Image from "next/image";
import SmartLink from "@/components/SmartLink";
import { site } from "@/lib/site";
import { deliverables, steps, type Faq } from "@/lib/content";
import PhoneImage from "@/components/PhoneImage";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    // Same treatment as the About heading on photo.ptdesign.net: Roboto Thin, uppercase.
    // Darker grey on light backgrounds so the thin strokes stay readable.
    <p
      className={`font-display text-[26px] font-thin uppercase leading-tight tracking-[1.6px] sm:text-[35px] ${
        light ? "text-[#cbc9c9]" : "text-[#8c8a8a]"
      }`}
    >
      {children}
    </p>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "red",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "red" | "outline" | "white";
}) {
  const styles = {
    red: "bg-red text-white shadow-lg shadow-red/25 hover:bg-red-dark",
    outline: "border-2 border-current hover:bg-white/10",
    white: "bg-white text-red shadow-lg hover:bg-mist",
  }[variant];
  return (
    <SmartLink
      href={href}
      className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-bold transition-colors ${styles}`}
    >
      {children}
    </SmartLink>
  );
}

export function Todo({ children }: { children: React.ReactNode }) {
  return <span className="todo">[{children}]</span>;
}

export function ContactValue({ kind, tone = "dark" }: { kind: "email" | "phone"; tone?: "dark" | "light" }) {
  if (kind === "phone") return <PhoneImage tone={tone} />;
  return site.email ? (
    <a href={`mailto:${site.email}`} className="underline underline-offset-4">
      {site.email}
    </a>
  ) : (
    <Todo>your email</Todo>
  );
}

export function MediaSlot({
  label,
  folder,
  video = false,
  className = "aspect-[4/3]",
}: {
  label: string;
  folder: string;
  video?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`placeholder-stripes flex flex-col items-center justify-center gap-2 border-2 border-dashed border-red/60 p-6 text-center ${className}`}
    >
      <span className="eyebrow text-red">{video ? "Video placeholder" : "Photo placeholder"}</span>
      <span className="font-semibold text-ink">{label}</span>
      <span className="font-mono text-xs text-muted">Add to: website media/{folder}</span>
    </div>
  );
}

export function Photo({
  src,
  alt,
  caption,
  className = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  position,
}: {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  className?: string;
  sizes?: string;
  // Which part of the photo stays in view when the frame crops it, e.g. "top".
  position?: string;
}) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-mist ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
      </div>
      {caption && <figcaption className="mt-2 font-mono text-xs text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function Section({
  children,
  tone = "white",
  className = "",
  id,
}: {
  children: React.ReactNode;
  tone?: "white" | "charcoal";
  className?: string;
  id?: string;
}) {
  const bg = { white: "bg-white", charcoal: "bg-charcoal text-white" }[tone];
  return (
    <section id={id} className={`${bg} ${className}`}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">{children}</div>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  small = false,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  small?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl space-y-5">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className={small ? "section-title" : "page-title"}>{title}</h1>
      {children && <div className="text-lg leading-relaxed text-muted">{children}</div>}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="border-t-2 border-ink pt-5">
          <span className="display text-3xl text-red">{i + 1}</span>
          <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Deliverables() {
  return (
    <dl className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {deliverables.map((d) => (
        <div key={d.label} className="bg-white p-5">
          <dt className="eyebrow text-muted">{d.label}</dt>
          <dd className="mt-1 font-semibold">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FaqList({ items, dark = false }: { items: Faq[]; dark?: boolean }) {
  return (
    <div className={`divide-y border-y ${dark ? "divide-white/15 border-white/15" : "divide-line border-line"}`}>
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-bold">
            <h3>{f.q}</h3>
            <span aria-hidden className={`mt-1 transition-transform group-open:rotate-45 ${dark ? "text-white" : "text-red"}`}>
              +
            </span>
          </summary>
          <p className={`mt-3 max-w-3xl leading-relaxed ${dark ? "text-white/80" : "text-muted"}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red to-magenta text-white">
      <Image
        src="/brand/pt-mark-white.png"
        alt=""
        width={392}
        height={322}
        className="absolute right-[4%] top-1/2 hidden h-52 w-auto -translate-y-1/2 opacity-20 sm:block"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="display max-w-xl text-2xl sm:text-4xl">Still have a question?</h2>
        <p className="mt-4 max-w-md text-white/90">Ask me directly. I reply within 24 hours.</p>
        <div className="mt-8">
          <ButtonLink href="/contact" variant="white">
            Request a quote →
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip({ light = false }: { light?: boolean }) {
  const items = [
    `FAA Part 107 certified since 2017`,
    "Insured, COI on request",
    "Files in 2 business days",
    "Phoenix metro & Maricopa County",
  ];
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold ${light ? "text-white/85" : "text-muted"}`}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2">
          <span aria-hidden className="text-sun">✓</span>
          {t}
        </li>
      ))}
    </ul>
  );
}
