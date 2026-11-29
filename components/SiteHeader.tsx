"use client";

import Image from "next/image";
import SmartLink from "@/components/SmartLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-black/5 bg-header">
      <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <SmartLink href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image
            src="/brand/pt-design-logo.png"
            alt="PT Design"
            width={394}
            height={82}
            className="h-8 w-auto sm:h-9"
            preload
          />
          <span className="eyebrow bg-red px-1.5 py-0.5 text-[0.65rem] text-white">Drone</span>
        </SmartLink>

        <button
          type="button"
          className="p-2 text-red"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {open && (
          <nav
            id="site-menu"
            aria-label="Main"
            className="absolute right-0 top-full w-full border-t border-black/10 bg-header shadow-xl sm:right-6 sm:w-72"
          >
            {nav.map((item) => {
              const active = item.href === pathname;
              return (
                <SmartLink
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-black/10 px-6 py-4 font-display text-sm uppercase tracking-[1px] transition-colors ${
                    active ? "bg-ink text-white" : "text-ink hover:bg-white/70"
                  }`}
                >
                  {item.label}
                </SmartLink>
              );
            })}
            <SmartLink
              href="/contact"
              onClick={() => setOpen(false)}
              className="block bg-red px-6 py-4 font-display text-sm font-bold uppercase tracking-[1px] text-white transition-colors hover:bg-red-dark"
            >
              Request a quote
            </SmartLink>
          </nav>
        )}
      </div>
    </header>
  );
}
