import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Icon, type IconName } from "@/components/site/icons";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageBanner, Reveal, SectionHeading, useToast } from "@/components/site/ui";
import { pageHead } from "@/lib/seo";
import { newId, useSite, whatsappHref } from "@/lib/site-store";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/validation";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const s = search["service"];
    return typeof s === "string" && s ? { service: s.slice(0, 120) } : {};
  },
  head: () =>
    pageHead("Contact Us", "Contact Jay Industries and Dynamics Private Limited, Empire Square, Chinchwad East, Pune, for industrial machinery installation, repair and maintenance enquiries."),
  component: ContactPage,
});

const EMPTY: EnquiryInput = { name: "", email: "", phone: "", company: "", service: "", message: "" };

function ContactPage() {
  const { data, update } = useSite();
  const toast = useToast();
  const { service } = Route.useSearch();
  const c = data.content;
  const contact = data.contact;
  const options = Array.from(new Set([...data.services.map((sv) => sv.title), "Consultation", "Other"]));
  const [form, setForm] = useState<EnquiryInput>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (service) setForm((f) => ({ ...f, service }));
  }, [service]);

  const set = (k: keyof EnquiryInput) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => {
      const { [k]: _removed, ...rest } = er;
      return rest;
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setSent(false);
      toast("error", "Please correct the highlighted fields and try again.");
      return;
    }
    const ok = update((d) => ({
      ...d,
      enquiries: [
        {
          id: newId(),
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          message: form.message.trim(),
          status: "New",
          date: new Date().toISOString(),
        },
        ...d.enquiries,
      ],
    }));
    if (!ok) {
      toast("error", "Your enquiry could not be saved on this device. Please try again.");
      return;
    }
    setForm(EMPTY);
    setSent(true);
    toast("success", "Thank you! Your enquiry has been submitted.");
  };

  const wa = whatsappHref(contact.whatsapp);
  const cards: { icon: IconName; label: string; value: string; href?: string }[] = [
    { icon: "pin", label: "Registered Office", value: contact.address },
    { icon: "phone", label: "Phone", value: contact.phone || "Phone number to be added", ...(contact.phone ? { href: `tel:${contact.phone.replace(/[^+\d]/g, "")}` } : {}) },
    { icon: "mail", label: "Email", value: contact.email || "Official email to be added", ...(contact.email ? { href: `mailto:${contact.email}` } : {}) },
    { icon: "whatsapp", label: "WhatsApp", value: contact.whatsapp || "WhatsApp number to be added", ...(wa ? { href: wa } : {}) },
    { icon: "instagram", label: "Instagram", value: contact.instagram ? "Visit our Instagram" : "Instagram link to be added", ...(contact.instagram ? { href: contact.instagram } : {}) },
  ];

  const field = (k: keyof EnquiryInput) => ({
    id: `f-${k}`,
    value: form[k],
    onChange: set(k),
    "aria-invalid": Boolean(errors[k]),
    className: `field ${errors[k] ? "border-destructive" : ""}`,
  });
  const err = (k: keyof EnquiryInput) => (errors[k] ? <p className="mt-1 text-xs font-semibold text-destructive">{errors[k]}</p> : null);

  return (
    <SiteLayout page="Contact Us">
      <PageBanner label="Contact" title={c.contactBannerTitle} text={c.contactBannerText} image={c.contactBannerImage} />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading eyebrow="Get in Touch" title="Contact information" text="Reach us through any of the channels below, or send us your requirement using the form." />
            <ul className="mt-8 space-y-4">
              {cards.map((x) => {
                const body = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-orange transition-colors group-hover:bg-orange group-hover:text-navy"><Icon name={x.icon} /></span>
                    <span className="min-w-0">
                      <span className="block text-xs font-extrabold tracking-wider text-steel uppercase">{x.label}</span>
                      <span className="mt-0.5 block font-semibold break-words text-ink">{x.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={x.label}>
                    {x.href ? (
                      <a href={x.href} target={x.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card-premium group flex items-start gap-4 p-4">{body}</a>
                    ) : (
                      <div className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-4 shadow-card">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form id="enquiry" onSubmit={submit} noValidate className="scroll-mt-28 rounded-2xl border border-border bg-card p-6 shadow-lift sm:p-8">
              <h2 className="text-2xl font-extrabold text-ink">Send us an enquiry</h2>
              <p className="mt-1 text-sm text-muted-foreground">Fields marked * are required.</p>
              {sent ? (
                <p role="status" className="mt-5 flex items-start gap-2 rounded-lg border border-success/40 bg-success/10 p-3 text-sm font-semibold text-ink">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-success" /> Your enquiry has been submitted. Our team will get back to you.
                </p>
              ) : null}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div><label htmlFor="f-name" className="field-label">Full Name *</label><input {...field("name")} autoComplete="name" maxLength={100} />{err("name")}</div>
                <div><label htmlFor="f-email" className="field-label">Email Address *</label><input {...field("email")} type="email" autoComplete="email" maxLength={255} />{err("email")}</div>
                <div><label htmlFor="f-phone" className="field-label">Phone Number *</label><input {...field("phone")} type="tel" autoComplete="tel" maxLength={20} />{err("phone")}</div>
                <div><label htmlFor="f-company" className="field-label">Company Name</label><input {...field("company")} autoComplete="organization" maxLength={120} />{err("company")}</div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-service" className="field-label">Service Required *</label>
                  <select {...field("service")}>
                    <option value="">Select a service</option>
                    {(form.service && !options.includes(form.service) ? [form.service, ...options] : options).map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                  {err("service")}
                </div>
                <div className="sm:col-span-2"><label htmlFor="f-message" className="field-label">Message *</label><textarea {...field("message")} rows={5} maxLength={2000} />{err("message")}</div>
              </div>
              <button type="submit" className="btn btn-orange mt-6 w-full sm:w-auto">Submit Enquiry <Icon name="arrow" className="size-4" /></button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="bg-light py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Location" title="Our registered office" text={contact.address} />
          <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title="Map showing the registered office of Jay Industries and Dynamics Private Limited"
              src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 sm:h-[460px]"
            />
          </div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-6">
            Open in Google Maps <Icon name="external" className="size-4" />
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
