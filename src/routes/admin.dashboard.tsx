import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { CategoryEditor, CrudModule, EnquiriesModule, FormModule, Panel, formatDate } from "@/components/admin/modules";
import type { FieldDef } from "@/components/admin/fields";
import { Icon, type IconName } from "@/components/site/icons";
import { Brand } from "@/components/site/SiteLayout";
import { StatusBadge, useToast } from "@/components/site/ui";
import { PROJECT_STATUSES, SERVICE_CATEGORIES } from "@/lib/site-data";
import { useSite } from "@/lib/site-store";

export const Route = createFileRoute("/admin/dashboard")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const t = search["tab"];
    return typeof t === "string" && t ? { tab: t } : {};
  },
  head: () => ({ meta: [{ title: "Admin Dashboard | Jay Industries and Dynamics" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: "overview", label: "Dashboard", icon: "grid" },
  { id: "content", label: "Website Content", icon: "file" },
  { id: "services", label: "Services", icon: "wrench" },
  { id: "projects", label: "Projects", icon: "briefcase" },
  { id: "industries", label: "Industries", icon: "factory" },
  { id: "gallery", label: "Gallery", icon: "image" },
  { id: "enquiries", label: "Enquiries", icon: "inbox" },
  { id: "contact", label: "Contact Info", icon: "phone" },
  { id: "seo", label: "SEO", icon: "globe" },
  { id: "settings", label: "General Settings", icon: "settings" },
];

const t = (key: string, label: string, type: FieldDef["type"] = "text", extra: Partial<FieldDef> = {}): FieldDef => ({ key, label, type, ...extra });
const banner = (p: string, name: string) => ({
  title: `${name} page banner`,
  fields: [t(`${p}BannerTitle`, "Banner heading", "text", { required: true }), t(`${p}BannerImage`, "Banner image", "image"), t(`${p}BannerText`, "Banner text", "textarea")],
});

function Dashboard() {
  const { data, update, ready, authed, logout, reset } = useSite();
  const toast = useToast();
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [menu, setMenu] = useState(false);
  const active = TABS.find((x) => x.id === tab) ?? TABS[0];

  useEffect(() => {
    if (ready && !authed) void navigate({ to: "/admin/login" });
  }, [ready, authed, navigate]);

  if (!ready || !authed || !active) {
    return <div className="grid min-h-screen place-items-center bg-light text-sm font-bold text-steel">Checking access…</div>;
  }
  const go = (id: string) => {
    setMenu(false);
    void navigate({ search: id === "overview" ? {} : { tab: id } });
  };
  const stats: { label: string; value: number; icon: IconName; tab: string }[] = [
    { label: "Total Services", value: data.services.length, icon: "wrench", tab: "services" },
    { label: "Total Projects", value: data.projects.length, icon: "briefcase", tab: "projects" },
    { label: "Total Enquiries", value: data.enquiries.length, icon: "inbox", tab: "enquiries" },
    { label: "Total Industries", value: data.industries.length, icon: "factory", tab: "industries" },
  ];

  return (
    <div className="min-h-screen bg-light lg:pl-64">
      {menu ? <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-navy/60 lg:hidden" onClick={() => setMenu(false)} /> : null}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:translate-x-0 ${menu ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="border-b border-sidebar-border p-5"><Brand /></div>
        <nav aria-label="Admin" className="flex-1 space-y-1 overflow-y-auto p-3">
          {TABS.map((x) => (
            <button key={x.id} type="button" aria-current={active.id === x.id ? "page" : undefined} onClick={() => go(x.id)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold transition-colors ${active.id === x.id ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}>
              <Icon name={x.icon} className="size-4.5 shrink-0" />{x.label}
              {x.id === "enquiries" && data.enquiries.some((e) => e.status === "New") ? <span className="ml-auto rounded-full bg-electric px-2 text-xs text-primary-foreground">{data.enquiries.filter((e) => e.status === "New").length}</span> : null}
            </button>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <button type="button" onClick={() => { logout(); toast("success", "You have been logged out."); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-sidebar-foreground/80 hover:bg-sidebar-accent">
            <Icon name="logout" className="size-4.5" /> Logout
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" aria-label="Open menu" className="grid size-10 shrink-0 place-items-center rounded-lg border border-input text-ink lg:hidden" onClick={() => setMenu(true)}><Icon name="menu" /></button>
          <h1 className="truncate text-xl font-extrabold text-ink">{active.label}</h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/" className="btn btn-outline px-3 py-2 text-xs"><Icon name="external" className="size-4" /><span className="hidden sm:inline">View Website</span></Link>
          <span className="hidden items-center gap-2 rounded-lg bg-light px-3 py-2 text-xs font-bold text-steel md:flex"><span className="size-2 rounded-full bg-success" />Admin</span>
        </div>
      </header>

      <main className="animate-page space-y-6 p-4 sm:p-6" key={active.id}>
        {active.id === "overview" ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <button key={s.label} type="button" onClick={() => go(s.tab)} className="card-premium flex items-center gap-4 p-5 text-left">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-orange"><Icon name={s.icon} /></span>
                  <span className="min-w-0"><span className="block text-xs font-extrabold tracking-wider text-steel uppercase">{s.label}</span><span className="block font-display text-3xl font-black text-ink">{s.value}</span></span>
                </button>
              ))}
            </div>
            <div className="grid gap-6 xl:grid-cols-2">
              <Panel title="Recent Enquiries" action={<button type="button" className="text-sm font-bold text-electric" onClick={() => go("enquiries")}>View all</button>}>
                {data.enquiries.length === 0 ? <p className="text-sm text-muted-foreground">No enquiries yet. Submissions from the Contact page appear here.</p> : (
                  <ul className="divide-y divide-border">
                    {data.enquiries.slice(0, 5).map((e) => (
                      <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                        <span className="min-w-0"><span className="block truncate font-bold text-ink">{e.name}</span><span className="block truncate text-xs text-muted-foreground">{e.service} · {formatDate(e.date)}</span></span>
                        <StatusBadge status={e.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </Panel>
              <Panel title="Recent Projects" action={<button type="button" className="text-sm font-bold text-electric" onClick={() => go("projects")}>Manage</button>}>
                {data.projects.length === 0 ? <p className="text-sm text-muted-foreground">No projects yet.</p> : (
                  <ul className="divide-y divide-border">
                    {data.projects.slice(0, 5).map((p) => (
                      <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                        <span className="min-w-0"><span className="block truncate font-bold text-ink">{p.title}</span><span className="block truncate text-xs text-muted-foreground">{p.category} · {p.location}</span></span>
                        <StatusBadge status={p.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </Panel>
              <Panel title="Quick Actions">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[["services", "Add or edit services", "wrench"], ["projects", "Add or edit projects", "briefcase"], ["content", "Edit homepage content", "file"], ["contact", "Update contact details", "phone"]].map(([id, label, icon]) => (
                    <button key={id} type="button" onClick={() => go(id ?? "overview")} className="btn btn-outline justify-start"><Icon name={(icon ?? "grid") as IconName} className="size-4" />{label}</button>
                  ))}
                </div>
              </Panel>
              <Panel title="Website Overview">
                <ul className="space-y-3">
                  {PROJECT_STATUSES.map((s) => {
                    const n = data.projects.filter((p) => p.status === s).length;
                    const pct = data.projects.length ? Math.round((n / data.projects.length) * 100) : 0;
                    return (
                      <li key={s}>
                        <div className="flex justify-between text-xs font-bold text-steel"><span>Projects — {s}</span><span>{n}</span></div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-light"><div className="h-full rounded-full bg-linear-to-r from-electric to-orange transition-all duration-500" style={{ width: `${pct}%` }} /></div>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">{data.gallery.length} gallery images · {data.projectCategories.length} project categories. All changes are saved in this browser only.</p>
                <button type="button" className="btn btn-outline mt-3 px-3 py-2 text-xs" onClick={() => { if (window.confirm("Reset all website content to the original demo content? Enquiries will also be cleared.")) { reset(); toast("success", "Demo content restored."); } }}>Reset demo content</button>
              </Panel>
            </div>
          </>
        ) : null}

        {active.id === "content" ? (
          <FormModule
            title="Website Content"
            description="Edit the text and images shown on the public pages."
            values={data.content}
            onSave={(v) => update((d) => ({ ...d, content: { ...d.content, ...v } }))}
            groups={[
              { title: "Homepage hero", fields: [t("heroHeading", "Hero heading", "text", { required: true }), t("heroImage", "Hero banner image", "image"), t("heroSubtitle", "Hero subtitle", "textarea")] },
              { title: "Company introduction", fields: [t("introTitle", "Introduction heading"), t("introText", "Introduction text", "textarea"), t("introImage1", "Main image", "image"), t("introImage2", "Second image", "image")] },
              { title: "Homepage sections", fields: [t("servicesTitle", "Services heading"), t("servicesText", "Services text"), t("whyTitle", "Why Choose Us heading"), t("whyText", "Why Choose Us text"), t("industriesTitle", "Industries heading"), t("industriesText", "Industries text"), t("processTitle", "Process heading"), t("processText", "Process text"), t("projectsTitle", "Projects heading"), t("projectsText", "Projects text", "textarea")] },
              { title: "Call to action", fields: [t("ctaHeading", "CTA heading", "text", { required: true }), t("ctaText", "CTA text", "textarea")] },
              { title: "About page", fields: [t("aboutOverview", "Company overview", "textarea"), t("aboutBusiness", "About our business", "textarea"), t("aboutImage", "Overview image", "image"), t("mission", "Our mission", "textarea"), t("vision", "Our vision", "textarea"), t("expertise", "Industrial expertise", "textarea"), t("expertiseImage", "Expertise image", "image")] },
              banner("about", "About"), banner("services", "Services"), banner("industries", "Industries"), banner("projects", "Projects"), banner("contact", "Contact"),
            ]}
          />
        ) : null}

        {active.id === "services" ? (
          <CrudModule title="Services" itemName="Service" icon="wrench" items={data.services} nameKey="title" filterKey="category"
            columns={[{ key: "title", label: "Title" }, { key: "category", label: "Category" }, { key: "short", label: "Summary" }]}
            fields={[t("title", "Service title", "text", { required: true }), t("category", "Category", "select", { options: SERVICE_CATEGORIES }), t("image", "Service image", "image"), t("short", "Short description", "textarea", { required: true }), t("description", "Detailed description", "textarea"), t("benefits", "Key benefits", "list"), t("applications", "Industrial applications", "list")]}
            onChange={(items) => update((d) => ({ ...d, services: items }))} />
        ) : null}

        {active.id === "projects" ? (
          <>
            <CrudModule title="Projects" itemName="Project" icon="briefcase" items={data.projects} nameKey="title" filterKey="status"
              columns={[{ key: "title", label: "Title" }, { key: "category", label: "Category" }, { key: "location", label: "Location" }, { key: "status", label: "Status" }]}
              fields={[t("title", "Project title", "text", { required: true }), t("category", "Category", "select", { options: data.projectCategories }), t("status", "Status", "select", { options: PROJECT_STATUSES, required: true }), t("location", "Location"), t("image", "Project image", "image"), t("description", "Description", "textarea")]}
              onChange={(items) => update((d) => ({ ...d, projects: items }))} />
            <CategoryEditor title="Project Categories" items={data.projectCategories} onChange={(c) => update((d) => ({ ...d, projectCategories: c }))} />
          </>
        ) : null}

        {active.id === "industries" ? (
          <CrudModule title="Industries" itemName="Industry" icon="factory" items={data.industries} nameKey="title"
            columns={[{ key: "title", label: "Title" }, { key: "description", label: "Description" }]}
            fields={[t("title", "Industry title", "text", { required: true }), t("image", "Industry image", "image"), t("description", "Description", "textarea"), t("applications", "Machinery or maintenance applications", "list")]}
            onChange={(items) => update((d) => ({ ...d, industries: items }))} />
        ) : null}

        {active.id === "gallery" ? (
          <>
            <CrudModule title="Gallery" itemName="Image" icon="image" items={data.gallery} nameKey="title" filterKey="category"
              columns={[{ key: "title", label: "Title" }, { key: "category", label: "Category" }]}
              fields={[t("title", "Image title", "text", { required: true }), t("category", "Category", "select", { options: data.galleryCategories }), t("image", "Image", "image", { required: true })]}
              onChange={(items) => update((d) => ({ ...d, gallery: items }))} />
            <CategoryEditor title="Gallery Categories" items={data.galleryCategories} onChange={(c) => update((d) => ({ ...d, galleryCategories: c }))} />
          </>
        ) : null}

        {active.id === "enquiries" ? <EnquiriesModule /> : null}

        {active.id === "contact" ? (
          <FormModule title="Contact Information" description="These details appear on the Contact page, footer and floating buttons." values={data.contact}
            onSave={(v) => update((d) => ({ ...d, contact: { ...d.contact, ...v } }))}
            groups={[{ title: "Contact details", fields: [t("phone", "Phone number"), t("email", "Email address"), t("whatsapp", "WhatsApp number", "text", { help: "Include the country code, e.g. 91XXXXXXXXXX." }), t("instagram", "Instagram URL"), t("address", "Company address", "textarea", { required: true })] }]} />
        ) : null}

        {active.id === "seo" ? (
          <FormModule title="SEO" description="Controls the browser title and search description." values={data.seo}
            onSave={(v) => update((d) => ({ ...d, seo: { ...d.seo, ...v } }))}
            groups={[{ title: "Search and sharing", fields: [t("title", "Website title", "text", { required: true }), t("keywords", "Keywords"), t("description", "Meta description", "textarea"), t("image", "Social sharing image", "image")] }]} />
        ) : null}

        {active.id === "settings" ? (
          <FormModule title="General Settings" description="Logo, favicon, footer and social links." values={data.settings}
            onSave={(v) => update((d) => ({ ...d, settings: { ...d.settings, ...v } }))}
            groups={[
              { title: "Branding", fields: [t("brandName", "Brand name", "text", { required: true }), t("brandTagline", "Brand tagline"), t("logo", "Company logo", "image", { small: true, help: "Leave empty to use the default logo." }), t("favicon", "Website favicon", "image", { small: true })] },
              { title: "Footer and social links", fields: [t("footerText", "Footer introduction", "textarea"), t("copyright", "Copyright text"), t("linkedin", "LinkedIn URL"), t("facebook", "Facebook URL")] },
            ]} />
        ) : null}
      </main>
    </div>
  );
}
