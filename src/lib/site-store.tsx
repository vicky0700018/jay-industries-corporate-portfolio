import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { defaultData, type SiteData } from "./site-data";

const DATA_KEY = "jid_site_data_v1";
const AUTH_KEY = "jid_admin_auth";

type Store = {
  data: SiteData;
  /** false until browser storage has been read */
  ready: boolean;
  /** Applies a change and saves it. Returns false when the browser refused to store it (storage full). */
  update: (fn: (d: SiteData) => SiteData) => boolean;
  reset: () => void;
  authed: boolean;
  login: () => void;
  logout: () => void;
};

const Ctx = createContext<Store | null>(null);

function merge(saved: Partial<SiteData>): SiteData {
  const arr = <T,>(v: T[] | undefined, d: T[]) => (Array.isArray(v) ? v : d);
  return {
    content: { ...defaultData.content, ...saved.content },
    contact: { ...defaultData.contact, ...saved.contact },
    seo: { ...defaultData.seo, ...saved.seo },
    settings: { ...defaultData.settings, ...saved.settings },
    services: arr(saved.services, defaultData.services),
    projects: arr(saved.projects, defaultData.projects),
    projectCategories: arr(saved.projectCategories, defaultData.projectCategories),
    industries: arr(saved.industries, defaultData.industries),
    gallery: arr(saved.gallery, defaultData.gallery),
    galleryCategories: arr(saved.galleryCategories, defaultData.galleryCategories),
    enquiries: arr(saved.enquiries, defaultData.enquiries),
  };
}

function read(): SiteData {
  try {
    const raw = window.localStorage.getItem(DATA_KEY);
    if (raw) return merge(JSON.parse(raw) as Partial<SiteData>);
  } catch {
    /* corrupted storage: fall back to defaults */
  }
  return defaultData;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(defaultData);
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);
  const ref = useRef(data);

  useEffect(() => {
    const d = read();
    ref.current = d;
    setData(d);
    setAuthed(window.localStorage.getItem(AUTH_KEY) === "1");
    setReady(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === DATA_KEY) {
        const next = read();
        ref.current = next;
        setData(next);
      }
      if (e.key === AUTH_KEY) setAuthed(e.newValue === "1");
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((fn: (d: SiteData) => SiteData) => {
    const next = fn(ref.current);
    try {
      window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    ref.current = next;
    setData(next);
    return true;
  }, []);

  const reset = useCallback(() => {
    window.localStorage.removeItem(DATA_KEY);
    ref.current = defaultData;
    setData(defaultData);
  }, []);

  const login = useCallback(() => {
    window.localStorage.setItem(AUTH_KEY, "1");
    setAuthed(true);
  }, []);
  const logout = useCallback(() => {
    window.localStorage.removeItem(AUTH_KEY);
    setAuthed(false);
  }, []);

  const value = useMemo(
    () => ({ data, ready, update, reset, authed, login, logout }),
    [data, ready, update, reset, authed, login, logout],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useSite must be used inside SiteProvider");
  return s;
}

export function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/** WhatsApp link for a stored number, or null when none is configured. */
export function whatsappHref(num: string): string | null {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}
