import { createFileRoute, Link } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaBand, DemoNotice, RegistrationPanel, Reveal, SectionHeading, SmartImage, StatusBadge } from "@/components/site/ui";
import { PROCESS, WHY_CHOOSE } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Jay Industries and Dynamics Private Limited",
      "Reliable industrial machinery installation, repair and maintenance solutions from Jay Industries and Dynamics Private Limited, Pune.",
    ),
  component: Home,
});

function Home() {
  const { data } = useSite();
  const c = data.content;
  return (
    <SiteLayout page="Home">
      {/* Hero */}
      <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-navy pt-28 pb-24">
        <SmartImage src={c.heroImage} alt="Industrial machinery inside a modern engineering factory" priority className="animate-slow-zoom absolute inset-0 -z-20 size-full" />
        <div className="bg-gradient-overlay absolute inset-0 -z-10" />
        <div className="bg-grid-lines absolute inset-0 -z-10 opacity-30" />
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="animate-rise eyebrow rounded-full border border-orange/40 bg-navy/50 px-4 py-2 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-orange" />
              Industrial Machinery Services · Pune
            </span>
            <h1 className="animate-rise mt-6 text-[2.6rem] leading-[1.02] font-black text-balance text-primary-foreground sm:text-6xl lg:text-7xl" style={{ animationDelay: "100ms" }}>
              {c.heroHeading}
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl" style={{ animationDelay: "200ms" }}>
              {c.heroSubtitle}
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
              <Link to="/services" className="btn btn-orange px-6 py-3.5">
                Explore Our Services <Icon name="arrow" className="size-4" />
              </Link>
              <Link to="/contact" className="btn btn-ghost-light px-6 py-3.5">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 border-t border-primary-foreground/10 bg-navy/70 backdrop-blur-md">
          <div className="container-x grid grid-cols-2 divide-x divide-primary-foreground/10 text-primary-foreground sm:grid-cols-4">
            {[
              { icon: "wrench", label: "Installation" },
              { icon: "settings", label: "Repair" },
              { icon: "shield", label: "Maintenance" },
              { icon: "headset", label: "Technical Support" },
            ].map((x, i) => (
              <div key={x.label} className={`flex items-center gap-3 px-3 py-4 sm:px-5 ${i > 1 ? "hidden sm:flex" : ""}`}>
                <Icon name={x.icon as "wrench"} className="size-5 shrink-0 text-orange" />
                <span className="min-w-0 truncate text-sm font-bold">{x.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <SmartImage src={c.introImage1} alt="Industrial machining centre on a factory floor" className="aspect-[4/3] w-[86%] rounded-2xl shadow-lift" />
            <SmartImage src={c.introImage2} alt="Technician tightening a bolt on an industrial gearbox" className="absolute -bottom-10 right-0 aspect-[4/3] w-[52%] rounded-2xl border-4 border-background shadow-lift" />
            <div className="absolute -top-5 -left-3 hidden rounded-xl bg-orange px-5 py-4 font-display text-navy shadow-lift sm:block">
              <div className="text-xs font-extrabold tracking-widest uppercase">NIC Activity</div>
              <div className="text-2xl font-black">33200</div>
            </div>
          </Reveal>
          <Reveal delay={120} className="pt-8 lg:pt-0">
            <SectionHeading eyebrow="Who We Are" title={c.introTitle} />
            <p className="mt-5 leading-relaxed text-muted-foreground">{c.introText}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Machinery installation", "Equipment repair", "Planned maintenance", "Technical support"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm font-bold text-ink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-electric/10 text-electric"><Icon name="check" className="size-3.5" /></span>
                  {x}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn btn-navy mt-8">
              Read More <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-light py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="What We Do" title={c.servicesTitle} text={c.servicesText} />
            <Link to="/services" className="btn btn-outline">View All Services <Icon name="arrow" className="size-4" /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.services.slice(0, 8).map((sv, i) => (
              <Reveal key={sv.id} delay={(i % 4) * 80}>
                <article className="card-premium group flex h-full flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <SmartImage src={sv.image} alt={sv.title} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-md bg-navy/80 px-2 py-1 font-display text-xs font-bold text-orange backdrop-blur-sm">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg leading-snug font-bold text-ink">{sv.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{sv.short}</p>
                    <Link to="/services" hash={`service-${sv.id}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-electric transition-all hover:gap-3">
                      View Details <Icon name="arrow" className="size-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-gradient-navy relative overflow-hidden py-20 sm:py-28">
        <div className="bg-grid-lines absolute inset-0 opacity-25" />
        <div className="container-x relative">
          <SectionHeading eyebrow="Why Choose Us" title={c.whyTitle} text={c.whyText} center light />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 90}>
                <div className="group h-full rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange/60 hover:bg-primary-foreground/10">
                  <span className="grid size-12 place-items-center rounded-xl bg-orange text-navy transition-transform duration-300 group-hover:rotate-6">
                    <Icon name={w.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-primary-foreground">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Sectors" title={c.industriesTitle} text={c.industriesText} />
            <Link to="/industries" className="btn btn-outline">View All Industries <Icon name="arrow" className="size-4" /></Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.industries.slice(0, 6).map((it, i) => (
              <Reveal key={it.id} delay={(i % 3) * 90}>
                <Link to="/industries" hash={`industry-${it.id}`} className="group relative block overflow-hidden rounded-2xl shadow-card">
                  <SmartImage src={it.image} alt={it.title} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <h3 className="min-w-0 text-lg font-bold text-primary-foreground">{it.title}</h3>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange text-navy transition-transform duration-300 group-hover:translate-x-1"><Icon name="arrow" className="size-4" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-light py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="How We Work" title={c.processTitle} text={c.processText} center />
          <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 bg-linear-to-r from-electric via-orange to-electric lg:block" />
            {PROCESS.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 110} className="relative h-full">
                  <div className="card-premium h-full p-6 pt-8 text-center">
                    <span className="relative mx-auto grid size-16 place-items-center rounded-full border-4 border-background bg-navy font-display text-xl font-black text-orange shadow-lift">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Sample Portfolio" title={c.projectsTitle} text={c.projectsText} />
            <Link to="/projects" className="btn btn-outline">View All Projects <Icon name="arrow" className="size-4" /></Link>
          </div>
          <DemoNotice className="mt-6" />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {data.projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <Link to="/projects" search={{ project: p.id }} className="card-premium group flex h-full flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <SmartImage src={p.image} alt={p.title} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute top-3 left-3 rounded bg-orange px-2 py-1 text-[10px] font-extrabold tracking-wider text-navy uppercase">Sample / Demo</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold tracking-wider text-electric uppercase">{p.category}</span>
                      <StatusBadge status={p.status} />
                    </div>
                    <h3 className="mt-3 text-lg leading-snug font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-steel"><Icon name="pin" className="size-4 shrink-0 text-orange" />{p.location}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Registration */}
      <section className="bg-light py-20 sm:py-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHeading eyebrow="Corporate Details" title="A registered private limited company" text="Jay Industries and Dynamics Private Limited is registered with the Registrar of Companies, Pune. Our statutory details are listed here for your reference." />
          </Reveal>
          <Reveal delay={120}><RegistrationPanel /></Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
