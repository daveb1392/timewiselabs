import { Products } from "@/components/sections/Products";
import { Team } from "@/components/sections/Team";
import { setRequestLocale } from "next-intl/server";

import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { FAQ } from "@/components/sections/FAQ";
import { CTABanner } from "@/components/sections/CTABanner";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Products />
      <ServicesGrid />
      <Team />
      <FAQ />
      <CTABanner />
    </>
  );
}
