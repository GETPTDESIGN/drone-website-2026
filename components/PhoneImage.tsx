"use client";

import Image from "next/image";
import { site } from "@/lib/site";

// Character codes, so the number never appears as plain text in HTML or JS.
const codes = [54, 48, 50, 54, 55, 55, 48, 53, 49, 50];

export default function PhoneImage({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { width, height } = site.phoneImage;
  return (
    <button
      type="button"
      aria-label="Call PT Design"
      title="Tap to call"
      onClick={() => {
        window.location.href = `tel:+1${String.fromCharCode(...codes)}`;
      }}
      className="cursor-pointer"
    >
      <Image
        src={site.phoneImage[tone]}
        alt="PT Design phone number"
        width={width}
        height={height}
        unoptimized
        className="h-5 w-auto"
      />
    </button>
  );
}
