"use client";

import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronDown, FileText, Plus, Trash2, Upload } from "lucide-react";
import { isValidEmail, isValidUrl, type Field } from "./schema";
import { previewUrl } from "./github";

type Obj = Record<string, unknown>;

export type Uploader = (file: File, kind: "pdf" | "image") => Promise<string>;

/* ---------- small building blocks ---------- */

export const btn = {
  base: "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-50",
  primary: "bg-blue-700 text-white hover:bg-blue-800",
  secondary: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100",
  danger: "border border-red-300 bg-white text-red-700 hover:bg-red-50",
  quiet: "text-slate-700 hover:bg-slate-100",
  icon: "inline-flex size-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:opacity-30 disabled:hover:bg-transparent",
};

const inputCls =
  "block w-full rounded-lg border border-slate-400 bg-white px-3.5 py-2.5 text-[16px] text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200";

function Hint({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-[14px] leading-snug text-slate-600">
      {children}
    </p>
  );
}

function move<T>(arr: T[], from: number, to: number) {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

/** Up, down and remove buttons for one row of a list. */
function RowTools({
  index,
  count,
  name,
  onMove,
  onRemove,
}: {
  index: number;
  count: number;
  name: string;
  onMove: (to: number) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex shrink-0 items-center">
      <button type="button" className={btn.icon} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move ${name} up`} title="Move up">
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
      <button type="button" className={btn.icon} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`Move ${name} down`} title="Move down">
        <ArrowDown className="size-5" aria-hidden="true" />
      </button>
      <button type="button" className={`${btn.icon} text-red-700 hover:bg-red-50`} onClick={onRemove} aria-label={`Remove ${name}`} title="Remove">
        <Trash2 className="size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------- fields ---------- */

export function Fields({ fields, value, onChange, path, upload }: { fields: Field[]; value: Obj; onChange: (v: Obj) => void; path: string; upload: Uploader }) {
  return (
    <div className="space-y-6">
      {fields.map((f) => (
        <FieldInput
          key={f.key}
          field={f}
          value={value?.[f.key]}
          onChange={(v) => onChange({ ...value, [f.key]: v })}
          path={`${path}.${f.key}`}
          upload={upload}
        />
      ))}
    </div>
  );
}

function FieldInput({ field: f, value, onChange, path, upload }: { field: Field; value: unknown; onChange: (v: unknown) => void; path: string; upload: Uploader }) {
  const id = `f-${path.replace(/[^a-zA-Z0-9]+/g, "-")}`;
  const hintId = `${id}-hint`;
  const describedBy = f.hint ? hintId : undefined;

  switch (f.kind) {
    case "text":
    case "url":
    case "email": {
      const v = typeof value === "string" ? value : "";
      const bad = v.trim() !== "" && ((f.kind === "url" && !isValidUrl(v)) || (f.kind === "email" && !isValidEmail(v)));
      const errId = `${id}-err`;
      return (
        <div>
          <label htmlFor={id} className="block text-[15px] font-semibold text-slate-900">
            {f.label}
          </label>
          <Hint id={hintId}>{f.hint}</Hint>
          <input
            id={id}
            type={f.kind === "text" ? "text" : f.kind}
            className={`${inputCls} mt-2`}
            value={v}
            placeholder={"placeholder" in f ? f.placeholder : undefined}
            aria-describedby={[describedBy, bad ? errId : ""].filter(Boolean).join(" ") || undefined}
            aria-invalid={bad || undefined}
            onChange={(e) => onChange(e.target.value)}
          />
          {bad && (
            <p id={errId} className="mt-1.5 text-[14px] font-medium text-red-700">
              {f.kind === "email" ? "This doesn't look like an email address." : "Use a full web address starting with https://"}
            </p>
          )}
        </div>
      );
    }
    case "textarea":
      return (
        <div>
          <label htmlFor={id} className="block text-[15px] font-semibold text-slate-900">
            {f.label}
          </label>
          <Hint id={hintId}>{f.hint}</Hint>
          <textarea
            id={id}
            rows={f.rows ?? 4}
            className={`${inputCls} mt-2 leading-relaxed`}
            value={typeof value === "string" ? value : ""}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      );
    case "toggle":
      return (
        <div className="flex items-start gap-3">
          <input
            id={id}
            type="checkbox"
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
            checked={value !== false && value !== undefined && value !== null}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.checked)}
          />
          <div>
            <label htmlFor={id} className="cursor-pointer text-[15px] font-semibold text-slate-900">
              {f.label}
            </label>
            <Hint id={hintId}>{f.hint}</Hint>
          </div>
        </div>
      );
    case "select":
      return (
        <div>
          <label htmlFor={id} className="block text-[15px] font-semibold text-slate-900">
            {f.label}
          </label>
          <Hint id={hintId}>{f.hint}</Hint>
          <select
            id={id}
            className={`${inputCls} mt-2`}
            value={typeof value === "string" ? value : ""}
            aria-describedby={describedBy}
            onChange={(e) => onChange(e.target.value)}
          >
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      );
    case "image":
    case "file":
      return <FileInput id={id} field={f} value={typeof value === "string" ? value : ""} onChange={onChange} upload={upload} />;
    case "strings":
      return <StringList id={id} field={f} value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} />;
    case "list":
      return <ObjectList id={id} field={f} value={Array.isArray(value) ? (value as Obj[]) : []} onChange={onChange} path={path} upload={upload} />;
    case "group":
      return (
        <fieldset className="min-w-0 rounded-xl border border-slate-300 p-4 sm:p-5" aria-describedby={describedBy}>
          <legend className="px-1 text-[15px] font-semibold text-slate-900">{f.label}</legend>
          <Hint id={hintId}>{f.hint}</Hint>
          <div className="mt-4">
            <Fields fields={f.fields} value={(value as Obj) ?? {}} onChange={onChange} path={path} upload={upload} />
          </div>
        </fieldset>
      );
  }
}

function FileInput({
  id,
  field,
  value,
  onChange,
  upload,
}: {
  id: string;
  field: Extract<Field, { kind: "image" | "file" }>;
  value: string;
  onChange: (v: string) => void;
  upload: Uploader;
}) {
  const [state, setState] = useState<{ busy: boolean; msg: string; error: boolean }>({ busy: false, msg: "", error: false });
  const isImage = field.kind === "image";

  async function onPick(file: File | undefined) {
    if (!file) return;
    setState({ busy: true, msg: `Uploading ${file.name}…`, error: false });
    try {
      const src = await upload(file, isImage ? "image" : "pdf");
      onChange(src);
      setState({ busy: false, msg: `Uploaded ${file.name}. Remember to save this section.`, error: false });
    } catch (e) {
      setState({ busy: false, msg: e instanceof Error ? e.message : "Upload failed.", error: true });
    }
  }

  return (
    <div>
      <p id={`${id}-label`} className="text-[15px] font-semibold text-slate-900">
        {field.label}
      </p>
      <Hint id={`${id}-hint`}>{field.hint}</Hint>
      <div className="mt-2 flex flex-wrap items-center gap-3 rounded-lg border border-slate-300 bg-slate-50 p-3">
        {value ? (
          isImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl(value)} alt="Current image" className="h-20 w-28 rounded-md border border-slate-300 bg-white object-cover" />
          ) : (
            <a href={previewUrl(value)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-blue-800 underline">
              <FileText className="size-5" aria-hidden="true" /> Open current file
            </a>
          )
        ) : (
          <span className="text-[15px] text-slate-600">{isImage ? "No image yet" : "No file yet"}</span>
        )}
        <div className="ml-auto flex flex-wrap gap-2">
          <label className={`${btn.base} ${btn.secondary} cursor-pointer focus-within:ring-4 focus-within:ring-blue-300`}>
            <Upload className="size-4" aria-hidden="true" />
            {value ? (isImage ? "Replace image" : "Replace file") : isImage ? "Upload image" : "Upload file"}
            <input
              id={id}
              type="file"
              accept={field.accept}
              className="sr-only"
              disabled={state.busy}
              aria-describedby={`${id}-label ${id}-hint`}
              onChange={(e) => {
                onPick(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {value && (
            <button type="button" className={`${btn.base} ${btn.quiet}`} onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
      </div>
      {value && <p className="mt-1 break-all text-[13px] text-slate-500">{value}</p>}
      <p role="status" className={`mt-1.5 text-[14px] ${state.error ? "text-red-700" : "text-slate-700"}`}>
        {state.msg}
      </p>
    </div>
  );
}

function StringList({
  id,
  field,
  value,
  onChange,
}: {
  id: string;
  field: Extract<Field, { kind: "strings" }>;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  return (
    <fieldset className="min-w-0" aria-describedby={field.hint ? `${id}-hint` : undefined}>
      <legend className="text-[15px] font-semibold text-slate-900">{field.label}</legend>
      <Hint id={`${id}-hint`}>{field.hint}</Hint>
      <ol className="mt-2 space-y-2">
        {value.map((item, i) => {
          const name = `${field.itemLabel} ${i + 1}`;
          const props = {
            id: `${id}-${i}`,
            className: inputCls,
            value: item,
            "aria-label": name[0].toUpperCase() + name.slice(1),
            autoFocus: focusIndex === i,
            onChange: (e: { target: { value: string } }) => onChange(value.map((v, j) => (j === i ? e.target.value : v))),
          };
          return (
            <li key={i} className="flex items-start gap-1">
              <span className="mt-3 w-7 shrink-0 text-right text-[14px] text-slate-500" aria-hidden="true">
                {i + 1}.
              </span>
              <div className="min-w-0 flex-1">{field.multiline ? <textarea rows={3} {...props} /> : <input type="text" {...props} />}</div>
              <RowTools
                index={i}
                count={value.length}
                name={name}
                onMove={(to) => onChange(move(value, i, to))}
                onRemove={() => onChange(value.filter((_, j) => j !== i))}
              />
            </li>
          );
        })}
      </ol>
      {value.length === 0 && <p className="mt-2 text-[15px] text-slate-600">Nothing here yet.</p>}
      <button
        type="button"
        className={`${btn.base} ${btn.secondary} mt-3`}
        onClick={() => {
          setFocusIndex(value.length);
          onChange([...value, ""]);
        }}
      >
        <Plus className="size-4" aria-hidden="true" /> Add {field.itemLabel}
      </button>
    </fieldset>
  );
}

function ObjectList({
  id,
  field,
  value,
  onChange,
  path,
  upload,
}: {
  id: string;
  field: Extract<Field, { kind: "list" }>;
  value: Obj[];
  onChange: (v: Obj[]) => void;
  path: string;
  upload: Uploader;
}) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <fieldset className="min-w-0" aria-describedby={field.hint ? `${id}-hint` : undefined}>
      <legend className="text-[15px] font-semibold text-slate-900">
        {field.label} <span className="font-normal text-slate-600">({value.length})</span>
      </legend>
      <Hint id={`${id}-hint`}>{field.hint}</Hint>
      <ol className="mt-2 space-y-2">
        {value.map((item, i) => {
          const title = String(item?.[field.titleKey] ?? "").trim();
          const name = title || `${field.itemLabel} ${i + 1}`;
          const isOpen = open.has(i);
          const panelId = `${id}-item-${i}`;
          return (
            <li key={i} className="rounded-xl border border-slate-300 bg-white">
              <div className="flex items-center gap-1 pr-1">
                <button
                  type="button"
                  className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-l-xl px-3 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i)}
                >
                  <ChevronDown className={`size-5 shrink-0 text-slate-600 transition-transform ${isOpen ? "" : "-rotate-90"}`} aria-hidden="true" />
                  <span className="text-[14px] text-slate-500">{i + 1}.</span>
                  <span className={`truncate text-[15px] font-semibold ${title ? "text-slate-900" : "italic text-slate-500"}`}>
                    {title || `New ${field.itemLabel}`}
                  </span>
                  {item?.hidden === true && (
                    <span className="shrink-0 rounded-full bg-slate-200 px-2 py-0.5 text-[12.5px] font-semibold text-slate-800">Hidden</span>
                  )}
                </button>
                <RowTools
                  index={i}
                  count={value.length}
                  name={name}
                  onMove={(to) => {
                    onChange(move(value, i, to));
                    setOpen(new Set());
                  }}
                  onRemove={() => {
                    onChange(value.filter((_, j) => j !== i));
                    setOpen(new Set());
                  }}
                />
              </div>
              {isOpen && (
                <div id={panelId} className="border-t border-slate-200 p-4 sm:p-5">
                  <Fields fields={field.fields} value={item ?? {}} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} path={`${path}.${i}`} upload={upload} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {value.length === 0 && <p className="mt-2 text-[15px] text-slate-600">Nothing here yet.</p>}
      <button
        type="button"
        className={`${btn.base} ${btn.secondary} mt-3`}
        onClick={() => {
          onChange([...value, field.newItem()]);
          setOpen(new Set([value.length]));
        }}
      >
        <Plus className="size-4" aria-hidden="true" /> Add {field.itemLabel}
      </button>
    </fieldset>
  );
}
