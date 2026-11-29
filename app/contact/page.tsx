import type { Metadata } from "next";
import { QuoteSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Request a Drone Photography Quote in Phoenix",
  description:
    "Request a quote for drone photography or aerial video in Phoenix and Maricopa County. Send the project description, location and the files you need. Reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return <QuoteSection heading="h1" />;
}
