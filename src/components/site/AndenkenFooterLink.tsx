"use client";

import { usePathname } from "next/navigation";
import Link from "@/components/site/LocalLink";

// The keepsake page and the guide (Ratgeber) are German only for now, so their
// footer links show on /de pages only.
export default function AndenkenFooterLink() {
  const pathname = usePathname();
  if (!(pathname === "/de" || pathname?.startsWith("/de/"))) return null;
  return (
    <>
      <Link href="/de/andenken">Andenken an Ihr Haustier</Link>
      <Link href="/de/ratgeber">Ratgeber</Link>
    </>
  );
}
