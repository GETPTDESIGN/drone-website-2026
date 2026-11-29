import Link from "next/link";
import type { ComponentProps } from "react";

// Next's <Link> stacks hashes in the URL on repeated same-page jumps ("#about#pricing"),
// so section links use a plain anchor and let the browser handle the jump.
export default function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (href.includes("#")) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
