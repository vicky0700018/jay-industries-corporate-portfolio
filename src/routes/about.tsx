import { createFileRoute } from "@tanstack/react-router";

import { Icon } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaBand, PageBanner, RegistrationPanel, Reveal, SectionHeading, SmartImage } from "@/components/site/ui";
import { VALUES, WHY_CHOOSE } from "@/lib/site-data";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead("About Us", "Company profile of Jay Industries and Dynamics Private Limited — industrial machinery installation, repair and maintenance, registered in Pune."),
  component: About,
});

function About() {
  const { data } = useSite();
  const c = data.content;
  return (
    <SiteLayout page="About Us">
      <PageBanner label="About Us" title={c.aboutBannerTitle} text={c.aboutBannerText} image={c.aboutBannerImage} />

      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Company Overview" title="Jay Industries and Dynamics Private Limited" />
            <p className="mt-5 leading-relaxed text-muted-foreground">{c.aboutOverview}</p>
            <h3 className="mt-8 text-xl font-bold text-ink">About Our Business</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{c.aboutBusiness}</p>
          </Reveal>
          <Reveal delay={120} className="relative">
            <SmartImage src={c.aboutImage} alt="Row of industrial machines along a factory aisle" className="aspect-[4/3] w-full rounded-2xl shadow-lift" />
            <div className="absolute -bottom-6 -left-4 max-w-[70%] rounded-xl bg-navy p-5 text-primary-foreground shadow-lift sm:-left-6">
              <div className="text-xs font-extrabold tracking-widest text-orange uppercase">Registered Office</div>
              <div className="mt-1 text-sm font-semibold">Chinchwad East, Pune, Maharashtra</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-light py-20 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { icon: "target" as const, title: "Our Mission", text: c.mission },
            { icon: "eye" as const, title: "Our Vision", text: c.vision },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 120}>
              <div className="card-premium relative h-full overflow-hidden p-8">
                <div className="absolute top-0 left-0 h-1.5 w-full bg-linear-to-r from-electric to-orange" />
                <span className="grid size-14 place-items-center rounded-xl bg-navy text-orange"><Icon name={m.icon} className="size-7" /></span>
                <h2 className="mt-6 text-2xl font-extrabold text-ink">{m.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="What Guides Us" title="Our Core Values" center />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="card-premium h-full p-6 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-electric/10 text-electric"><Icon name={v.icon} className="size-6" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Statutory Details" title="Company Registration Information" center />
          <Reveal className="mx-auto mt-10 max-w-4xl"><RegistrationPanel /></Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SmartImage src={c.expertiseImage} alt="Close-up of industrial gears and a drive shaft" className="aspect-[4/3] w-full rounded-2xl shadow-lift" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Capabilities" title="Our Industrial Expertise" text={c.expertise} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {data.services.map((sv) => (
                <li key={sv.id} className="flex items-start gap-2.5 text-sm font-bold text-ink">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-orange text-navy"><Icon name="check" className="size-3" /></span>
                  {sv.title}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-gradient-navy relative overflow-hidden py-20 sm:py-28">
        <div className="bg-grid-lines absolute inset-0 opacity-25" />
        <div className="container-x relative">
          <SectionHeading eyebrow="Our Approach" title="Why Choose Jay Industries and Dynamics" center light />
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 90} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-orange/50 text-orange"><Icon name={w.icon} className="size-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-bold text-primary-foreground">{w.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-foreground/70">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
