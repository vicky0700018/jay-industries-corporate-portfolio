import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaBand, PageBanner, Reveal, SmartImage } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/services")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" && c ? { category: c } : {};
  },
  head: () =>
    pageHead("Services", "Industrial machinery installation, equipment repair, preventive maintenance, inspection, troubleshooting, servicing, technical support and performance optimization."),
  component: Services,
});

function Services() {
  const { data } = useSite();
  const c = data.content;
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const categories = Array.from(new Set(data.services.map((sv) => sv.category).filter(Boolean)));
  const active = category && categories.includes(category) ? category : "All";
  const list = active === "All" ? data.services : data.services.filter((sv) => sv.category === active);
  return (
    <SiteLayout page="Services">
      <PageBanner label="Services" title={c.servicesBannerTitle} text={c.servicesBannerText} image={c.servicesBannerImage} />

      <section className="sticky top-16 z-30 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-x flex gap-2 overflow-x-auto py-3" role="group" aria-label="Filter services by category">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={active === cat}
              onClick={() => void navigate({ search: cat === "All" ? {} : { category: cat }, resetScroll: false })}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-all ${active === cat ? "bg-navy text-primary-foreground shadow-card" : "bg-light text-steel hover:bg-electric/10 hover:text-electric"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-x space-y-20 sm:space-y-28">
          {list.length === 0 ? <p className="rounded-2xl bg-light p-10 text-center font-semibold text-muted-foreground">No services have been added yet.</p> : null}
          {list.map((sv, i) => (
            <article key={sv.id} id={`service-${sv.id}`} className="grid scroll-mt-36 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={`relative ${i % 2 ? "lg:order-2" : ""}`}>
                <SmartImage src={sv.image} alt={sv.title} priority={i === 0} className="aspect-[4/3] w-full rounded-2xl shadow-lift" />
                <span className="absolute -top-4 -left-2 rounded-xl bg-orange px-4 py-2 font-display text-2xl font-black text-navy shadow-lift sm:-left-4">{String(i + 1).padStart(2, "0")}</span>
              </Reveal>
              <Reveal delay={120}>
                <span className="rounded-full bg-electric/10 px-3 py-1 text-xs font-extrabold tracking-wider text-electric uppercase">{sv.category}</span>
                <h2 className="mt-4 text-3xl leading-tight font-extrabold text-ink">{sv.title}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{sv.description}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-extrabold tracking-widest text-steel uppercase">Key Benefits</h3>
                    <ul className="mt-3 space-y-2">
                      {sv.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm font-semibold text-ink">
                          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success" />{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold tracking-widest text-steel uppercase">Industrial Applications</h3>
                    <ul className="mt-3 space-y-2">
                      {sv.applications.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm font-semibold text-ink">
                          <Icon name="settings" className="mt-0.5 size-4 shrink-0 text-orange" />{a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Link to="/contact" search={{ service: sv.title }} hash="enquiry" className="btn btn-electric mt-8">
                  Enquire About This Service <Icon name="arrow" className="size-4" />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
