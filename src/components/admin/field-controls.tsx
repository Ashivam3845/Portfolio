"use client";

import React, { useState } from "react";
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconLoader2,
  IconPlus,
  IconTrash,
  IconX,
} from "@tabler/icons-react";

const INPUT_CLASS =
  "w-full rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-white/10 dark:bg-zinc-950/70 dark:focus:border-amber-300/60 dark:focus:ring-amber-300/15";

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  help,
  type = "text",
  mono = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  help?: string;
  type?: "text" | "email" | "url" | "date";
  mono?: boolean;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${INPUT_CLASS} ${mono ? "font-mono text-xs" : ""}`}
      />
      {help && <span className="block text-[11px] text-muted-foreground">{help}</span>}
    </label>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  help,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  help?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
        className={INPUT_CLASS}
      />
      {help && <span className="block text-[11px] text-muted-foreground">{help}</span>}
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
  help,
  mono = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  help?: string;
  mono?: boolean;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${INPUT_CLASS} resize-y leading-relaxed ${mono ? "font-mono text-xs" : ""}`}
      />
      {help && <span className="block text-[11px] text-muted-foreground">{help}</span>}
    </label>
  );
}

export function ToggleField({
  label,
  checked,
  onChange,
  description,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
      <span>
        <span className="block text-xs font-medium text-foreground">{label}</span>
        {description && (
          <span className="block text-[11px] text-muted-foreground">
            {description}
          </span>
        )}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-indigo-600 dark:accent-amber-300"
      />
    </label>
  );
}

export function TagsInput({
  label,
  values,
  onChange,
  placeholder = "Add tag and press Enter",
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const clean = draft.trim();
    if (!clean) return;
    if (!values.includes(clean)) {
      onChange([...values, clean]);
    }
    setDraft("");
  };

  return (
    <div className="space-y-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <div className="flex flex-wrap gap-1.5 rounded-lg border border-zinc-200/90 bg-white p-2 dark:border-white/10 dark:bg-zinc-950/70">
        {values.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(values.filter((_, i) => i !== idx))}
              aria-label={`Remove ${tag}`}
              className="text-muted-foreground hover:text-destructive cursor-pointer"
            >
              <IconX className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !draft && values.length > 0) {
              onChange(values.slice(0, -1));
            }
          }}
          onBlur={add}
          placeholder={placeholder}
          className="min-w-[140px] flex-1 bg-transparent px-1 py-0.5 text-xs text-foreground placeholder:text-muted-foreground/70 outline-none"
        />
      </div>
    </div>
  );
}

export function StringListEditor({
  label,
  values,
  onChange,
  placeholder = "Enter item text...",
  addLabel = "Add item",
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">{label}</span>
        <button
          type="button"
          onClick={() => onChange([...values, ""])}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground hover:bg-secondary cursor-pointer"
        >
          <IconPlus className="h-3 w-3" />
          {addLabel}
        </button>
      </div>
      {values.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
          No items yet.
        </p>
      ) : (
        <div className="space-y-2">
          {values.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <textarea
                rows={2}
                value={item}
                placeholder={placeholder}
                onChange={(e) => {
                  const next = [...values];
                  next[idx] = e.target.value;
                  onChange(next);
                }}
                className={`${INPUT_CLASS} resize-y text-xs`}
              />
              <button
                type="button"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
                aria-label="Remove item"
                className="mt-1 rounded-md border border-border p-1.5 text-muted-foreground hover:border-destructive/50 hover:text-destructive cursor-pointer"
              >
                <IconTrash className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ItemToolbar({
  title,
  index,
  total,
  onMoveUp,
  onMoveDown,
  onDelete,
}: {
  title: string;
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-3">
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-amber-300">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="truncate text-sm font-semibold text-foreground">
          {title || "Untitled item"}
        </span>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={index === 0}
          aria-label="Move up"
          className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          <IconArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={index === total - 1}
          aria-label="Move down"
          className="rounded-md border border-border p-1 text-muted-foreground hover:text-foreground disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
        >
          <IconArrowDown className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete item"
          className="rounded-md border border-border p-1 text-muted-foreground hover:border-destructive/50 hover:text-destructive cursor-pointer"
        >
          <IconTrash className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export function SaveBar({
  dirty,
  saving,
  savedMessage,
  error,
  onSave,
  onReset,
}: {
  dirty: boolean;
  saving: boolean;
  savedMessage: string | null;
  error: string | null;
  onSave: () => void;
  onReset?: () => void;
}) {
  return (
    <div className="sticky bottom-4 z-30 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200/90 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/95">
      <div className="text-xs">
        {error ? (
          <span className="font-medium text-destructive">{error}</span>
        ) : savedMessage ? (
          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
            <IconCheck className="h-4 w-4" />
            {savedMessage}
          </span>
        ) : dirty ? (
          <span className="font-medium text-amber-600 dark:text-amber-300">
            Unsaved changes
          </span>
        ) : (
          <span className="text-muted-foreground">All changes saved</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        {dirty && onReset && (
          <button
            type="button"
            onClick={onReset}
            disabled={saving}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground disabled:opacity-50 cursor-pointer"
          >
            Discard
          </button>
        )}
        <button
          type="button"
          onClick={onSave}
          disabled={saving || !dirty}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-45 dark:bg-amber-300 dark:text-zinc-950 dark:hover:bg-amber-200 cursor-pointer disabled:cursor-not-allowed"
        >
          {saving && <IconLoader2 className="h-3.5 w-3.5 animate-spin" />}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}
