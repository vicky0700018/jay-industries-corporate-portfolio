import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { Icon } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaBand, DemoNotice, Modal, PageBanner, Reveal, SectionHeading, SmartImage, StatusBadge } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/projects")({
  validateSearch: (search: Record<string, unknown>): { category?: string; project?: string } => {
    const c = search["category"];
    const p = search["project"];
    return {
      ...(typeof c === "string" && c ? { category: c } : {}),
      ...(typeof p === "string" && p ? { project: p } : {}),
    };
  },
  head: () =>
    pageHead("Projects", "Illustrative sample project portfolio from Jay Industries and Dynamics Private Limited — demonstration content, not verified company projects."),
  component: Projects,
});

function Projects() {
  const { data } = useSite();
  const c = data.content;
  const { category, project } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [galleryCat, setGalleryCat] = useState("All");

  const categories = Array.from(new Set([...data.projectCategories, ...data.projects.map((p) => p.category)].filter(Boolean)));
  const active = category && categories.includes(category) ? category : "All";
  const list = active === "All" ? data.projects : data.projects.filter((p) => p.category === active);
  const selected = project ? data.projects.find((p) => p.id === project) : undefined;
  const close = () => void navigate({ search: (prev) => (prev.category ? { category: prev.category } : {}), resetScroll: false });
  const gallery = galleryCat === "All" ? data.gallery : data.gallery.filter((g) => g.category === galleryCat);

  return (
    <SiteLayout page="Projects">
      <PageBanner label="Projects" title={c.projectsBannerTitle} text={c.projectsBannerText} image={c.projectsBannerImage} />

      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Sample Portfolio" title="Demonstration project gallery" text={c.projectsText} />
          <DemoNotice className="mt-6" />
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={active === cat}
                onClick={() => void navigate({ search: cat === "All" ? {} : { category: cat }, resetScroll: false })}
                className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${active === cat ? "bg-navy text-primary-foreground shadow-card" : "bg-light text-steel hover:bg-electric/10 hover:text-electric"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          {list.length === 0 ? (
            <p className="mt-10 rounded-2xl bg-light p-10 text-center font-semibold text-muted-foreground">No sample projects in this category yet.</p>
          ) : null}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90}>
                <button
                  type="button"
                  onClick={() => void navigate({ search: (prev) => ({ ...prev, project: p.id }), resetScroll: false })}
                  className="card-premium group flex h-full w-full flex-col overflow-hidden text-left"
                >
                  <div className="relative overflow-hidden">
                    <SmartImage src={p.image} alt={p.title} priority={i < 3} className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute top-3 left-3 rounded bg-orange px-2 py-1 text-[10px] font-extrabold tracking-wider text-navy uppercase">Sample / Demo</span>
                    <div className="absolute inset-0 grid place-items-center bg-navy/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="btn btn-orange">View Project <Icon name="arrow" className="size-4" /></span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold tracking-wider text-electric uppercase">{p.category}</span>
                      <StatusBadge status={p.status} />
                    </div>
                    <h2 className="mt-3 text-lg leading-snug font-bold text-ink">{p.title}</h2>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-steel"><Icon name="pin" className="size-4 shrink-0 text-orange" />{p.location}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {data.gallery.length ? (
        <section className="bg-light py-16 sm:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Gallery" title="Industrial work gallery" text="Representative images of industrial machinery and workshop environments." />
            <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
              {["All", ...data.galleryCategories].map((cat) => (
                <button key={cat} type="button" aria-pressed={galleryCat === cat} onClick={() => setGalleryCat(cat)} className={`rounded-full px-4 py-2 text-sm font-bold transition-all ${galleryCat === cat ? "bg-navy text-primary-foreground" : "bg-card text-steel hover:text-electric"}`}>
                  {cat}
                </button>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {gallery.map((g) => (
                <figure key={g.id} className="group relative overflow-hidden rounded-2xl shadow-card">
                  <SmartImage src={g.image} alt={g.title} className="aspect-square w-full transition-transform duration-700 group-hover:scale-110" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy to-transparent p-4 pt-10 text-sm font-bold text-primary-foreground">
                    {g.title}
                    <span className="block text-xs font-semibold text-orange">{g.category}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            {gallery.length === 0 ? <p className="mt-6 font-semibold text-muted-foreground">No images in this category yet.</p> : null}
          </div>
        </section>
      ) : null}

      <CtaBand />

      <Modal open={Boolean(selected)} title={selected?.title ?? "Project"} onClose={close} wide>
        {selected ? (
          <div>
            <SmartImage src={selected.image} alt={selected.title} priority className="aspect-[16/9] w-full rounded-xl" />
            <DemoNotice className="mt-4" />
            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              <div><dt className="field-label">Category</dt><dd className="font-bold text-ink">{selected.category}</dd></div>
              <div><dt className="field-label">Location</dt><dd className="font-bold text-ink">{selected.location}</dd></div>
              <div><dt className="field-label">Status</dt><dd><StatusBadge status={selected.status} /></dd></div>
            </dl>
            <h3 className="field-label mt-5">Project Description</h3>
            <p className="leading-relaxed text-muted-foreground">{selected.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" search={{ service: "Consultation" }} hash="enquiry" className="btn btn-electric">Discuss a Similar Requirement</Link>
              <button type="button" onClick={close} className="btn btn-outline">Close</button>
            </div>
          </div>
        ) : null}
      </Modal>
    </SiteLayout>
  );
}
