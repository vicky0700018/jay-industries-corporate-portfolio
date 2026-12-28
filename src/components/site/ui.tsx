import { Link } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { registrationRows } from "@/lib/site-data";
import { useSite } from "@/lib/site-store";

import { Icon } from "./icons";

/* ---------- Toasts ---------- */
type Toast = { id: number; kind: "success" | "error" | "info"; text: string };
const ToastCtx = createContext<(kind: Toast["kind"], text: string) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const seq = useRef(0);
  const push = useCallback((kind: Toast["kind"], text: string) => {
    seq.current += 1;
    const id = seq.current;
    setToasts((t) => [...t, { id, kind, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed top-4 right-4 z-[100] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`animate-toast pointer-events-auto flex items-start gap-3 rounded-xl border-l-4 bg-card p-4 text-sm font-semibold text-ink shadow-lift ${
              t.kind === "success" ? "border-success" : t.kind === "error" ? "border-destructive" : "border-electric"
            }`}
          >
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-primary-foreground ${
                t.kind === "success" ? "bg-success" : t.kind === "error" ? "bg-destructive" : "bg-electric"
              }`}
            >
              <Icon name={t.kind === "error" ? "x" : "check"} className="size-3" />
            </span>
            <span className="min-w-0 flex-1">{t.text}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToasts((all) => all.filter((x) => x.id !== t.id))}
              className="text-muted-foreground hover:text-ink"
            >
              <Icon name="x" className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);

/* ---------- Modal ---------- */
export function Modal({
  open,
  title,
  onClose,
  children,
  wide = false,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button type="button" aria-label="Close dialog" className="absolute inset-0 bg-navy/70 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`animate-page relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-card shadow-lift sm:rounded-2xl ${wide ? "sm:max-w-3xl" : "sm:max-w-xl"}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <h2 className="min-w-0 truncate text-lg font-bold text-ink">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-light hover:text-ink">
            <Icon name="x" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.classList.add("is-visible");
            io.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Image with fallback ---------- */
export const FALLBACK_IMAGE = "/assets/fallback.svg";

export function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  useEffect(() => {
    // Catches a load error that happened before the page became interactive.
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);
  return (
    <img
      ref={ref}
      src={failed || !src ? FALLBACK_IMAGE : src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

/* ---------- Shared sections ---------- */
export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="eyebrow">
        <span className="h-px w-8 bg-orange" />
        {eyebrow}
      </span>
      <h2 className={`mt-3 text-3xl leading-tight font-extrabold text-balance sm:text-4xl ${light ? "text-primary-foreground" : "text-ink"}`}>{title}</h2>
      {text ? <p className={`mt-4 text-base leading-relaxed ${light ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{text}</p> : null}
    </div>
  );
}

export function PageBanner({ label, title, text, image }: { label: string; title: string; text: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pt-36 pb-20 sm:pt-44 sm:pb-28">
      <SmartImage src={image} alt="" priority className="animate-slow-zoom absolute inset-0 -z-20 size-full" />
      <div className="bg-gradient-overlay absolute inset-0 -z-10" />
      <div className="bg-grid-lines absolute inset-0 -z-10 opacity-40" />
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="animate-rise flex items-center gap-2 text-xs font-bold tracking-widest text-primary-foreground/70 uppercase">
          <Link to="/" className="hover:text-orange">Home</Link>
          <Icon name="chevron" className="size-3" />
          <span className="text-orange">{label}</span>
        </nav>
        <h1 className="animate-rise mt-5 max-w-3xl text-4xl leading-[1.05] font-extrabold text-balance text-primary-foreground sm:text-6xl" style={{ animationDelay: "80ms" }}>
          {title}
        </h1>
        <p className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80" style={{ animationDelay: "160ms" }}>
          {text}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-linear-to-r from-orange via-electric to-transparent" />
    </section>
  );
}

export function CtaBand() {
  const { data } = useSite();
  return (
    <section className="bg-light py-16 sm:py-20">
      <div className="container-x">
        <Reveal>
          <div className="bg-gradient-navy relative overflow-hidden rounded-3xl px-6 py-12 shadow-lift sm:px-14 sm:py-16">
            <div className="bg-grid-lines absolute inset-0 opacity-30" />
            <div className="absolute -top-24 -right-24 size-72 rounded-full bg-orange/20 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <h2 className="text-3xl leading-tight font-extrabold text-balance text-primary-foreground sm:text-4xl">{data.content.ctaHeading}</h2>
                <p className="mt-4 max-w-xl text-primary-foreground/75">{data.content.ctaText}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-orange">
                  Contact Us <Icon name="arrow" className="size-4" />
                </Link>
                <Link to="/contact" search={{ service: "Consultation" }} hash="enquiry" className="btn btn-ghost-light">
                  Request a Consultation
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function RegistrationPanel() {
  const { data } = useSite();
  const rows = registrationRows(data.contact.address);
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <div className="bg-gradient-navy flex flex-wrap items-center justify-between gap-3 px-6 py-5">
        <div className="flex min-w-0 items-center gap-3 text-primary-foreground">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-foreground/10">
            <Icon name="file" />
          </span>
          <h3 className="min-w-0 text-lg font-bold">Company Registration Information</h3>
        </div>
        <span className="rounded-full bg-success/20 px-3 py-1 text-xs font-bold tracking-wider text-primary-foreground uppercase ring-1 ring-success/60">
          Status: Active
        </span>
      </div>
      <dl className="grid sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.label} className={`border-b border-border px-6 py-4 sm:odd:border-r ${r.label === "Registered Office" ? "sm:col-span-2 sm:border-r-0" : ""}`}>
            <dt className="text-xs font-bold tracking-wider text-steel uppercase">{r.label}</dt>
            <dd className="mt-1 font-semibold break-words text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function DemoNotice({ className = "" }: { className?: string }) {
  return (
    <p className={`inline-flex items-start gap-2 rounded-lg border border-orange/40 bg-orange/10 px-4 py-2.5 text-sm font-semibold text-ink ${className}`}>
      <span className="mt-0.5 shrink-0 rounded bg-orange px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider text-navy uppercase">Demo</span>
      These are illustrative sample projects for demonstration only — not verified or completed company projects.
    </p>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "Completed" || status === "Closed"
      ? "bg-success/15 text-success"
      : status === "In Progress" || status === "Contacted" || status === "In Review"
        ? "bg-electric/15 text-electric"
        : status === "On Hold"
          ? "bg-destructive/10 text-destructive"
          : "bg-orange/20 text-ink";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${tone}`}>{status}</span>;
}
