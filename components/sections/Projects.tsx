import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const projects = [
  { key: "ai", href: "/services/ai-consulting" },
  { key: "product", href: "/#products" },
  { key: "data", href: "/services/data-analytics" },
] as const;

function ProjectMark({ kind }: { kind: (typeof projects)[number]["key"] }) {
  return (
    <svg viewBox="0 0 80 64" width="80" height="64" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => {
        if (kind === "ai") return <ellipse key={i} cx="38" cy="32" rx="30" ry="12" transform={`rotate(${i * 20} 38 32)`} />;
        if (kind === "product") return <rect key={i} x={5 + i * 3} y={19 - i * 2} width="39" height="42" rx="7" />;
        return <ellipse key={i} cx="36" cy={13 + i * 4.75} rx="29" ry="11" />;
      })}
    </svg>
  );
}

export async function Projects() {
  const t = await getTranslations("projects");
  const cases = await getTranslations("caseStudies");
  const items = cases.raw("items") as { group: string; title: string; body: string }[];
  return (
    <section className="work" id="projects">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">{t("title")}</h2>
          <Link className="inline-flex items-center gap-2 font-bold text-accent" href="/services">
            {t("all")} <ArrowRight size={18} />
          </Link>
        </div>
        <div className="work-grid">
          {projects.map(({key, href}) => (
            <article key={key}>
              <Link href={href}>
                <div className="flex items-center justify-between">
                  <ProjectMark kind={key} />
                  <ArrowUpRight size={22} />
                </div>
                <h3>{t(`${key}.title`)}</h3>
              </Link>
              {items.filter(item => item.group === key).map(({title, body}, index) => (
                <details key={title} open={index === 0}>
                  <summary>{title}<Plus size={17} aria-hidden="true" /></summary>
                  <p>{body}</p>
                </details>
              ))}
            </article>
          ))}
        </div>
        <Link className="mt-9 inline-flex items-center gap-2 font-bold text-accent" href="/case-studies">
          {cases("viewAll")} <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
