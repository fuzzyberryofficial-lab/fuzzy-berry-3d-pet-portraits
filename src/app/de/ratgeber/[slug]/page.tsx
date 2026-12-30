import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site";
import { RATGEBER, findRatgeber } from "@/lib/ratgeber";
import RatgeberArticlePage from "@/components/ratgeber/RatgeberArticlePage";

export const dynamicParams = false;

export function generateStaticParams() {
  return RATGEBER.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = findRatgeber(slug);
  if (!a) return {};
  return {
    title: { absolute: a.metaTitle },
    description: a.description,
    // German only, so no hreflang pair.
    alternates: { canonical: `${SITE_URL}/de/ratgeber/${a.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = findRatgeber(slug);
  if (!a) notFound();
  return <RatgeberArticlePage article={a} />;
}
