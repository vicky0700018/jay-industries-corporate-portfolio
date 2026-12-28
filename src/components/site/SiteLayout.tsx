import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { useSite, whatsappHref } from "@/lib/site-store";

import { Icon, LogoMark } from "./icons";
import { useToast } from "./ui";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Brand({ light = true }: { light?: boolean }) {
  const { data } = useSite();
  const { logo, brandName, brandTagline } = data.settings;
  return (
    <span className="flex min-w-0 items-center gap-3">
      {logo ? <img src={logo} alt="" className="size-10 shrink-0 rounded-lg object-contain" /> : <LogoMark className="size-10 shrink-0 ring-1 ring-primary-foreground/20 rounded-[14px]" />}
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display text-base font-extrabold tracking-wide uppercase ${light ? "text-primary-foreground" : "text-ink"}`}>{brandName}</span>
        <span className={`block truncate text-[11px] font-semibold tracking-wider ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{brandTagline}</span>
      </span>
    </span>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "bg-navy/95 shadow-lift backdrop-blur-md" : "bg-linear-to-b from-navy/70 to-transparent"}`}>
      <div className={`container-x flex items-center justify-between gap-4 transition-all duration-300 ${solid ? "h-16" : "h-20"}`}>
        <Link to="/" aria-label="Jay Industries and Dynamics — Home" className="min-w-0">
          <Brand />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="group relative px-3 py-2 text-sm font-bold text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              activeProps={{ className: "text-primary-foreground", "aria-current": "page" }}
            >
              {({ isActive }) => (
                <>
                  {n.label}
                  <span className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </>
              )}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/contact" hash="enquiry" className="btn btn-orange hidden px-4 py-2.5 sm:inline-flex">
            Get in Touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-lg border border-primary-foreground/25 text-primary-foreground lg:hidden"
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label="Mobile" className="animate-page border-t border-primary-foreground/10 bg-navy lg:hidden">
          <div className="container-x flex flex-col py-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-primary-foreground/10 py-3.5 text-base font-bold text-primary-foreground/80"
                activeProps={{ className: "text-orange", "aria-current": "page" }}
              >
                {n.label}
                <Icon name="chevron" className="size-4" />
              </Link>
            ))}
            <Link to="/contact" hash="enquiry" onClick={() => setOpen(false)} className="btn btn-orange mt-4 mb-2">
              Get in Touch
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function Footer() {
  const { data } = useSite();
  const { contact, settings, services } = data;
  const wa = whatsappHref(contact.whatsapp);
  const socials = [
    { name: "Instagram", icon: "instagram" as const, href: contact.instagram },
    { name: "WhatsApp", icon: "whatsapp" as const, href: wa ?? "" },
    { name: "LinkedIn", icon: "linkedin" as const, href: settings.linkedin },
    { name: "Facebook", icon: "facebook" as const, href: settings.facebook },
  ].filter((x) => x.href);
  return (
    <footer className="bg-navy text-primary-foreground/75">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.1fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{settings.footerText}</p>
          {socials.length ? (
            <div className="mt-6 flex gap-2">
              {socials.map((x) => (
                <a key={x.name} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.name} className="grid size-10 place-items-center rounded-lg bg-primary-foreground/10 text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-orange hover:text-navy">
                  <Icon name={x.icon} className="size-4.5" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-widest text-primary-foreground uppercase">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="transition-colors hover:text-orange">{n.label}</Link>
              </li>
            ))}
            <li>
              <Link to="/admin/login" className="transition-colors hover:text-orange">Admin Login</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-widest text-primary-foreground uppercase">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.slice(0, 8).map((sv) => (
              <li key={sv.id}>
                <Link to="/services" hash={`service-${sv.id}`} className="transition-colors hover:text-orange">{sv.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-widest text-primary-foreground uppercase">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><Icon name="pin" className="mt-0.5 size-4 shrink-0 text-orange" /><span className="min-w-0">{contact.address}</span></li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-orange" />
              {contact.phone ? <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-orange">{contact.phone}</a> : <span>Phone number to be added</span>}
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-orange" />
              {contact.email ? <a href={`mailto:${contact.email}`} className="min-w-0 break-all hover:text-orange">{contact.email}</a> : <span>Official email to be added</span>}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center text-xs sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {settings.copyright}</p>
          <p className="font-semibold text-primary-foreground/90">Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingButtons() {
  const { data } = useSite();
  const toast = useToast();
  const { contact } = data;
  const wa = whatsappHref(contact.whatsapp);
  const tel = contact.phone.replace(/[^+\d]/g, "");
  const base = "group relative grid size-12 place-items-center rounded-full text-primary-foreground shadow-lift ring-2 ring-background/70 transition-all duration-300 hover:-translate-y-1 hover:scale-110 sm:size-14";
  const tip = "pointer-events-none absolute right-full mr-3 hidden rounded-md bg-navy px-2.5 py-1 text-xs font-bold whitespace-nowrap text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100 sm:block";
  const missing = (what: string) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    toast("info", `${what} has not been added yet. It can be set in Admin → Contact Information.`);
  };
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a href={contact.instagram || "#"} onClick={contact.instagram ? undefined : missing("The Instagram link")} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={`${base} bg-instagram`}>
        <Icon name="instagram" className="size-6" />
        <span className={tip}>Instagram</span>
      </a>
      <a href={wa ?? "#"} onClick={wa ? undefined : missing("The WhatsApp number")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={`${base} bg-whatsapp`}>
        <Icon name="whatsapp" className="size-6" />
        <span className={tip}>WhatsApp</span>
      </a>
      <a href={tel ? `tel:${tel}` : "#"} onClick={tel ? undefined : missing("The phone number")} aria-label="Call Now" className={`${base} bg-electric`}>
        <Icon name="phone" className="size-5.5" />
        <span className={tip}>Call Now</span>
      </a>
    </div>
  );
}

/** Applies the admin's SEO and favicon settings to the open page. */
function useSeo(page: string) {
  const { data, ready } = useSite();
  const { seo, settings } = data;
  useEffect(() => {
    if (!ready) return;
    document.title = page === "Home" ? seo.title : `${page} | ${seo.title}`;
    const set = (sel: string, attr: string, key: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(sel);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    set('meta[name="description"]', "name", "description", seo.description);
    set('meta[name="keywords"]', "name", "keywords", seo.keywords);
    if (seo.image) set('meta[property="og:image"]', "property", "og:image", seo.image);
    const icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (icon && settings.favicon) {
      icon.href = settings.favicon;
      if (!settings.favicon.endsWith(".svg")) icon.removeAttribute("type");
    }
  }, [ready, page, seo.title, seo.description, seo.keywords, seo.image, settings.favicon]);
}

export function SiteLayout({ page, children }: { page: string; children: ReactNode }) {
  useSeo(page);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-orange focus:px-3 focus:py-2 focus:text-navy">Skip to content</a>
      <Header />
      <main id="main" className="animate-page flex-1">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
