import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaBand, PageBanner, Reveal, SectionHeading, SmartImage } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/industries")({
  head: () =>
    pageHead("Industries We Serve", "Machinery installation, repair and maintenance services for manufacturing, engineering, production, processing and factory operations."),
  component: Industries,
});

function Industries() {
  const { data } = useSite();
  const c = data.content;
  return (
    <SiteLayout page="Industries We Serve">
      <PageBanner label="Industries" title={c.industriesBannerTitle} text={c.industriesBannerText} image={c.industriesBannerImage} />

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Sectors" title={c.industriesTitle} text={c.industriesText} center />
          {data.industries.length === 0 ? <p className="mt-10 rounded-2xl bg-light p-10 text-center font-semibold text-muted-foreground">No industries have been added yet.</p> : null}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {data.industries.map((it, i) => (
              <Reveal key={it.id} delay={(i % 2) * 110}>
                <article id={`industry-${it.id}`} className="card-premium group flex h-full scroll-mt-28 flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <SmartImage src={it.image} alt={it.title} priority={i < 2} className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/85 via-navy/10 to-transparent" />
                    <h2 className="absolute inset-x-0 bottom-0 p-6 text-2xl font-extrabold text-primary-foreground">{it.title}</h2>
                    <span className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-orange font-display text-sm font-black text-navy">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="leading-relaxed text-muted-foreground">{it.description}</p>
                    <h3 className="mt-5 text-xs font-extrabold tracking-widest text-steel uppercase">Machinery & Maintenance Applications</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {it.applications.map((a) => (
                        <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-light px-3 py-1.5 text-xs font-bold text-ink">
                          <Icon name="wrench" className="size-3.5 text-electric" />{a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/services" className="btn btn-navy">See Our Services <Icon name="arrow" className="size-4" /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
