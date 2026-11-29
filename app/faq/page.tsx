import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { CtaBand, FaqList, PageIntro, Section } from "@/components/ui";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Drone Photography FAQ: Licensing, Pricing, Airspace & Delivery",
  description:
    "Answers to common questions about hiring a drone pilot in Phoenix: FAA Part 107 licensing, insurance, cost, flying near Sky Harbor, weather, delivery time and usage rights.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Section>
        <PageIntro eyebrow="FAQ" title="Questions about hiring a drone pilot." small />
        <div className="mt-12">
          <FaqList items={faqs} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
