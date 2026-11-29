import Image from "next/image";
import SmartLink from "@/components/SmartLink";
import { nav, site } from "@/lib/site";
import { ContactValue } from "@/components/ui";

export default function SiteFooter() {
  return (
    <footer className="bg-footer text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <p className="max-w-sm">
          {site.fullName}. Aerial photos and video by {site.owner}, architectural photographer and
          FAA Part 107 certified drone pilot since {site.faaSince}. Serving the {site.areaServed}.
        </p>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          {nav.map((item) => (
            <SmartLink key={item.href} href={item.href} className="w-fit underline-offset-4 hover:text-white hover:underline">
              {item.label}
            </SmartLink>
          ))}
        </nav>
        <div className="space-y-3">
          <a href={site.photographyUrl} className="block w-fit underline underline-offset-4 hover:text-white">
            Ground-level commercial photography
          </a>
          <p>
            <ContactValue kind="email" />
          </p>
          <p className="opacity-80">
            <ContactValue kind="phone" tone="light" />
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 border-t border-white/10 py-10">
        <Image src="/brand/pt-mark-white.png" alt="" width={392} height={322} className="h-10 w-auto opacity-30" />
        <p className="text-[15px] font-light text-white/40">
          All Rights Reserved © {new Date().getFullYear()} PT DESIGN
        </p>
      </div>
    </footer>
  );
}
