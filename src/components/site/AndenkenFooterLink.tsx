"use client";

import { usePathname } from "next/navigation";
import Link from "@/components/site/LocalLink";

// The keepsake page is German only for now, so its footer link shows on /de pages only.
export default function AndenkenFooterLink() {
  const pathname = usePathname();
  if (!(pathname === "/de" || pathname?.startsWith("/de/"))) return null;
  return <Link href="/de/andenken">Andenken an Ihr Haustier</Link>;
}
