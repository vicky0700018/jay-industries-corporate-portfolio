import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/site/icons";
import { Modal, SmartImage, StatusBadge, useToast } from "@/components/site/ui";
import { ENQUIRY_STATUSES, type Enquiry } from "@/lib/site-data";
import { newId, useSite } from "@/lib/site-store";

import { FieldInput, STORAGE_FULL, type FieldDef } from "./fields";

type Row = Record<string, unknown>;
const asRow = (x: unknown) => x as Row;
const text = (v: unknown) => (Array.isArray(v) ? v.join(", ") : typeof v === "string" ? v : "");

export function Panel({ title, description, action, children }: { title: string; description?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-ink">{title}</h2>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function EmptyState({ icon, title, text: body }: { icon: IconName; title: string; text: string }) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed border-input bg-light px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-card text-steel shadow-card"><Icon name={icon} className="size-6" /></span>
      <h3 className="mt-4 font-bold text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

export function ConfirmDelete({ open, name, onCancel, onConfirm }: { open: boolean; name: string; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Modal open={open} title="Confirm deletion" onClose={onCancel}>
      <p className="text-ink">Are you sure you want to delete <strong>{name}</strong>? This cannot be undone.</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn btn-danger" onClick={onConfirm}>Delete</button>
      </div>
    </Modal>
  );
}

/* ---------- Generic add / edit / delete list ---------- */
export function CrudModule<T extends { id: string }>({
  title,
  itemName,
  icon,
  items,
  fields,
  columns,
  nameKey,
  filterKey,
  onChange,
}: {
  title: string;
  itemName: string;
  icon: IconName;
  items: T[];
  fields: FieldDef[];
  columns: { key: string; label: string }[];
  nameKey: string;
  filterKey?: string;
  onChange: (items: T[]) => boolean;
}) {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<{ id: string | null; form: Record<string, string> } | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const imageKey = fields.find((f) => f.type === "image")?.key;

  const filterOptions = useMemo(
    () => (filterKey ? Array.from(new Set(items.map((it) => text(asRow(it)[filterKey])).filter(Boolean))) : []),
    [items, filterKey],
  );
  const shown = items.filter((it) => {
    const row = asRow(it);
    if (filterKey && filter && text(row[filterKey]) !== filter) return false;
    const q = query.trim().toLowerCase();
    return !q || fields.some((f) => f.type !== "image" && text(row[f.key]).toLowerCase().includes(q));
  });

  const open = (item: T | null) => {
    const form: Record<string, string> = {};
    for (const f of fields) {
      const v = item ? asRow(item)[f.key] : undefined;
      form[f.key] = Array.isArray(v) ? v.join("\n") : typeof v === "string" ? v : "";
    }
    setEditing({ id: item ? item.id : null, form });
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const missing = fields.find((f) => f.required && !(editing.form[f.key] ?? "").trim());
    if (missing) {
      toast("error", `${missing.label} is required.`);
      return;
    }
    const built: Row = { id: editing.id ?? newId() };
    for (const f of fields) {
      const v = editing.form[f.key] ?? "";
      built[f.key] = f.type === "list" ? v.split("\n").map((x) => x.trim()).filter(Boolean) : f.type === "image" ? v : v.trim();
    }
    const item = built as unknown as T;
    const next = editing.id ? items.map((it) => (it.id === editing.id ? item : it)) : [item, ...items];
    if (!onChange(next)) {
      toast("error", STORAGE_FULL);
      return;
    }
    toast("success", `${itemName} ${editing.id ? "updated" : "added"}.`);
    setEditing(null);
  };

  return (
    <Panel
      title={title}
      description={`${items.length} ${items.length === 1 ? "item" : "items"}`}
      action={<button type="button" className="btn btn-orange px-4 py-2.5" onClick={() => open(null)}><Icon name="plus" className="size-4" /> Add {itemName}</button>}
    >
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="relative min-w-0 flex-1 basis-56">
          <span className="sr-only">Search {title}</span>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className="field pl-9" placeholder={`Search ${title.toLowerCase()}…`} value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        {filterKey ? (
          <select aria-label="Filter" className="field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All</option>
            {filterOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : null}
      </div>

      {shown.length === 0 ? (
        <EmptyState icon={icon} title={items.length ? "No matches found" : `No ${title.toLowerCase()} yet`} text={items.length ? "Try a different search or filter." : `Use "Add ${itemName}" to create the first one.`} />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-light text-xs font-extrabold tracking-wider text-steel uppercase">
              <tr>
                {imageKey ? <th className="px-4 py-3">Image</th> : null}
                {columns.map((c) => <th key={c.key} className="px-4 py-3">{c.label}</th>)}
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((it) => {
                const row = asRow(it);
                return (
                  <tr key={it.id} className="border-t border-border transition-colors hover:bg-light/60">
                    {imageKey ? <td className="px-4 py-3"><SmartImage src={text(row[imageKey])} alt="" className="h-12 w-16 rounded-md" /></td> : null}
                    {columns.map((c) => (
                      <td key={c.key} className="max-w-xs px-4 py-3 align-middle">
                        {c.key === "status" ? <StatusBadge status={text(row[c.key])} /> : <span className={`line-clamp-2 ${c.key === nameKey ? "font-bold text-ink" : "text-muted-foreground"}`}>{text(row[c.key])}</span>}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button type="button" aria-label={`Edit ${text(row[nameKey])}`} className="grid size-9 place-items-center rounded-lg border border-input text-steel hover:border-electric hover:text-electric" onClick={() => open(it)}><Icon name="edit" className="size-4" /></button>
                        <button type="button" aria-label={`Delete ${text(row[nameKey])}`} className="grid size-9 place-items-center rounded-lg border border-input text-steel hover:border-destructive hover:text-destructive" onClick={() => setDeleting(it)}><Icon name="trash" className="size-4" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={Boolean(editing)} title={`${editing?.id ? "Edit" : "Add"} ${itemName}`} onClose={() => setEditing(null)} wide>
        {editing ? (
          <form onSubmit={save} className="space-y-4">
            {fields.map((f) => (
              <FieldInput key={f.key} def={f} idPrefix="crud" value={editing.form[f.key] ?? ""} onChange={(v) => setEditing((ed) => (ed ? { ...ed, form: { ...ed.form, [f.key]: v } } : ed))} />
            ))}
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="btn btn-electric">Save {itemName}</button>
            </div>
          </form>
        ) : null}
      </Modal>
      <ConfirmDelete
        open={Boolean(deleting)}
        name={deleting ? text(asRow(deleting)[nameKey]) : ""}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          onChange(items.filter((it) => it.id !== deleting.id));
          toast("success", `${itemName} deleted.`);
          setDeleting(null);
        }}
      />
    </Panel>
  );
}

/* ---------- Generic settings form ---------- */
export function FormModule({
  title,
  description,
  values,
  groups,
  onSave,
}: {
  title: string;
  description: string;
  values: Record<string, string>;
  groups: { title: string; fields: FieldDef[] }[];
  onSave: (values: Record<string, string>) => boolean;
}) {
  const toast = useToast();
  const [form, setForm] = useState(values);
  useEffect(() => setForm(values), [values]);
  const dirty = Object.keys(form).some((k) => form[k] !== values[k]);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const missing = groups.flatMap((g) => g.fields).find((f) => f.required && !(form[f.key] ?? "").trim());
        if (missing) return toast("error", `${missing.label} is required.`);
        if (onSave(form)) toast("success", `${title} saved. The website has been updated.`);
        else toast("error", STORAGE_FULL);
      }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-extrabold text-ink">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn btn-outline px-4 py-2.5" disabled={!dirty} onClick={() => setForm(values)}>Discard</button>
          <button type="submit" className="btn btn-electric px-4 py-2.5" disabled={!dirty}>Save Changes</button>
        </div>
      </div>
      {groups.map((g) => (
        <Panel key={g.title} title={g.title}>
          <div className="grid gap-5 lg:grid-cols-2">
            {g.fields.map((f) => (
              <div key={f.key} className={f.type === "text" || f.type === "select" ? "" : "lg:col-span-2"}>
                <FieldInput def={f} idPrefix="form" value={form[f.key] ?? ""} onChange={(v) => setForm((old) => ({ ...old, [f.key]: v }))} />
              </div>
            ))}
          </div>
        </Panel>
      ))}
      <div className="flex justify-end">
        <button type="submit" className="btn btn-electric" disabled={!dirty}>Save Changes</button>
      </div>
    </form>
  );
}

/* ---------- Category chips ---------- */
export function CategoryEditor({ title, items, onChange }: { title: string; items: string[]; onChange: (items: string[]) => void }) {
  const toast = useToast();
  const [value, setValue] = useState("");
  const add = (e: FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    if (items.some((x) => x.toLowerCase() === v.toLowerCase())) return toast("error", "That category already exists.");
    onChange([...items, v]);
    setValue("");
    toast("success", "Category added.");
  };
  return (
    <Panel title={title} description="Categories appear as filters on the website.">
      <ul className="flex flex-wrap gap-2">
        {items.map((c) => (
          <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-light py-1.5 pr-1.5 pl-3 text-sm font-bold text-ink">
            {c}
            <button type="button" aria-label={`Remove category ${c}`} className="grid size-6 place-items-center rounded-full text-muted-foreground hover:bg-destructive hover:text-destructive-foreground" onClick={() => { onChange(items.filter((x) => x !== c)); toast("success", "Category removed."); }}>
              <Icon name="x" className="size-3.5" />
            </button>
          </li>
        ))}
        {items.length === 0 ? <li className="text-sm text-muted-foreground">No categories yet.</li> : null}
      </ul>
      <form onSubmit={add} className="mt-4 flex max-w-md gap-2">
        <input className="field" placeholder="New category name" aria-label="New category name" value={value} maxLength={40} onChange={(e) => setValue(e.target.value)} />
        <button type="submit" className="btn btn-navy shrink-0 px-4 py-2.5">Add</button>
      </form>
    </Panel>
  );
}

/* ---------- Enquiries ---------- */
export const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

export function EnquiriesModule() {
  const { data, update } = useSite();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [viewId, setViewId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Enquiry | null>(null);
  const items = data.enquiries;
  const viewing = items.find((e) => e.id === viewId);
  const q = query.trim().toLowerCase();
  const shown = items.filter(
    (e) => (!status || e.status === status) && (!q || [e.name, e.email, e.phone, e.company, e.service, e.message].some((v) => v.toLowerCase().includes(q))),
  );
  const setEnquiryStatus = (id: string, s: string) => {
    update((d) => ({ ...d, enquiries: d.enquiries.map((e) => (e.id === id ? { ...e, status: s } : e)) }));
    toast("success", `Enquiry marked as ${s}.`);
  };
  return (
    <Panel title="Enquiries" description={`${items.length} received through the contact form`}>
      <div className="mb-4 flex flex-wrap gap-3">
        <label className="relative min-w-0 flex-1 basis-56">
          <span className="sr-only">Search enquiries</span>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className="field pl-9" placeholder="Search by name, email, service…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <select aria-label="Filter by status" className="field w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {shown.length === 0 ? (
        <EmptyState icon="inbox" title={items.length ? "No matches found" : "No enquiries yet"} text={items.length ? "Try a different search or status." : "Enquiries submitted on the Contact page will appear here."} />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-light text-xs font-extrabold tracking-wider text-steel uppercase">
              <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Received</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {shown.map((e) => (
                <tr key={e.id} className="border-t border-border hover:bg-light/60">
                  <td className="px-4 py-3"><div className="font-bold text-ink">{e.name}</div><div className="text-xs text-muted-foreground">{e.email}</div></td>
                  <td className="px-4 py-3 text-muted-foreground">{e.service}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{formatDate(e.date)}</td>
                  <td className="px-4 py-3">
                    <select aria-label={`Status for ${e.name}`} className="field w-auto py-1.5 text-xs font-bold" value={e.status} onChange={(ev) => setEnquiryStatus(e.id, ev.target.value)}>
                      {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button type="button" aria-label={`View enquiry from ${e.name}`} className="grid size-9 place-items-center rounded-lg border border-input text-steel hover:border-electric hover:text-electric" onClick={() => setViewId(e.id)}><Icon name="eye" className="size-4" /></button>
                      <button type="button" aria-label={`Delete enquiry from ${e.name}`} className="grid size-9 place-items-center rounded-lg border border-input text-steel hover:border-destructive hover:text-destructive" onClick={() => setDeleting(e)}><Icon name="trash" className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal open={Boolean(viewing)} title="Enquiry details" onClose={() => setViewId(null)}>
        {viewing ? (
          <div className="space-y-4">
            <dl className="grid gap-4 sm:grid-cols-2">
              {[["Full Name", viewing.name], ["Email", viewing.email], ["Phone", viewing.phone], ["Company", viewing.company || "—"], ["Service Required", viewing.service], ["Received", formatDate(viewing.date)]].map(([l, v]) => (
                <div key={l}><dt className="field-label">{l}</dt><dd className="font-semibold break-words text-ink">{v}</dd></div>
              ))}
            </dl>
            <div><h3 className="field-label">Message</h3><p className="rounded-lg bg-light p-3 text-sm leading-relaxed whitespace-pre-wrap text-ink">{viewing.message}</p></div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm font-bold text-steel">Status
                <select className="field w-auto" value={viewing.status} onChange={(ev) => setEnquiryStatus(viewing.id, ev.target.value)}>
                  {ENQUIRY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <button type="button" className="btn btn-outline" onClick={() => setViewId(null)}>Close</button>
            </div>
          </div>
        ) : null}
      </Modal>
      <ConfirmDelete
        open={Boolean(deleting)}
        name={deleting ? `the enquiry from ${deleting.name}` : ""}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (!deleting) return;
          update((d) => ({ ...d, enquiries: d.enquiries.filter((e) => e.id !== deleting.id) }));
          toast("success", "Enquiry deleted.");
          setDeleting(null);
        }}
      />
    </Panel>
  );
}
