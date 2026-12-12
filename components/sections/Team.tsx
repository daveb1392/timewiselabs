import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

const members = [
  { key: "david", name: "David Badovinac", initials: "DB", domain: "davidbadovinac.com" },
  { key: "mario", name: "Mario Paz Urbieta", initials: "MPU", domain: "mariopazurbieta.com" },
] as const;

export async function Team({ about = false }: { about?: boolean }) {
  const t = await getTranslations("aboutPage");
  const Heading = about ? "h1" : "h2";
  const MemberHeading = about ? "h2" : "h3";

  return (
    <section className="team">
      <div className="wrap">
        <p className="kicker">Timewise Labs · Asunción, PY</p>
        <Heading>{t("title")}</Heading>
        <p className="mt-5 max-w-2xl text-lg text-text-mid">{t("lead")}</p>
        <div className="pair">
          {members.map(({ key, name, initials, domain }) => (
            <article key={key} className="flex flex-col border-t border-[#bbcece] pt-6">
              <div className="flex items-center gap-4">
                <span className="monogram" aria-hidden="true">{initials}</span>
                <div>
                  <MemberHeading className="member-name">{name}</MemberHeading>
                  <p className="mt-1 font-medium text-accent">{t(`${key}.role`)}</p>
                </div>
              </div>
              <p className="my-5 max-w-lg flex-1 leading-relaxed text-text-mid">{t(`${key}.bio`)}</p>
              <a href={`https://${domain}/`} className="inline-flex items-center gap-1 self-start font-semibold hover:underline">
                {domain} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        {!about && (
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 font-bold text-accent">
            {t("more")} <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}
