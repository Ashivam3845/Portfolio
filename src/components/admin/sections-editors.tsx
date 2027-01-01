"use client";

import React, { useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import type {
  AchievementEntry,
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  PatentEntry,
  ProjectEntry,
  SkillGroup,
} from "@/data/data";
import type {
  ContactIconKey,
  ContactItem,
  SiteContent,
  ToolItem,
} from "@/lib/content-types";
import {
  ItemToolbar,
  NumberField,
  StringListEditor,
  TagsInput,
  TextAreaField,
  TextField,
  ToggleField,
  moveItem,
} from "@/components/admin/field-controls";

const CARD_CLASS =
  "space-y-4 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-white/10 dark:bg-zinc-950/60";

const ICON_OPTIONS: ContactIconKey[] = [
  "mail",
  "linkedin",
  "github",
  "globe",
  "x",
  "instagram",
  "youtube",
];

function AddButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-indigo-400/60 bg-indigo-50/60 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100/70 dark:border-amber-300/35 dark:bg-amber-300/10 dark:text-amber-200 dark:hover:bg-amber-300/15 cursor-pointer"
    >
      <IconPlus className="h-4 w-4" />
      {label}
    </button>
  );
}

export function ProfileHeroEditor({
  value,
  onChange,
}: {
  value: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  const update = <K extends keyof SiteContent>(k: K, v: SiteContent[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <div className="space-y-5">
      <div className={CARD_CLASS}>
        <h3 className="text-sm font-semibold text-foreground">
          Identity &amp; Contact Profile
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Full Name"
            value={value.name}
            onChange={(v) => update("name", v)}
          />
          <TextField
            label="Professional Title"
            value={value.title}
            onChange={(v) => update("title", v)}
          />
          <TextField
            label="First Name (Hero)"
            value={value.firstName}
            onChange={(v) => update("firstName", v)}
          />
          <TextField
            label="Last Name (Hero gradient)"
            value={value.lastName}
            onChange={(v) => update("lastName", v)}
          />
          <TextField
            label="Email"
            type="email"
            value={value.email}
            onChange={(v) => update("email", v)}
          />
          <TextField
            label="Phone"
            value={value.phone}
            onChange={(v) => update("phone", v)}
          />
          <TextField
            label="Location"
            value={value.location}
            onChange={(v) => update("location", v)}
          />
          <TextField
            label="Dashboard Globe Label"
            value={value.dashboardLocationLabel}
            onChange={(v) => update("dashboardLocationLabel", v)}
          />
        </div>
        <TextAreaField
          label="Profile Summary"
          value={value.summary}
          rows={3}
          onChange={(v) => update("summary", v)}
        />
      </div>

      <div className={CARD_CLASS}>
        <h3 className="text-sm font-semibold text-foreground">Hero Section</h3>
        <TextField
          label="Eyebrow Label"
          value={value.heroEyebrow}
          onChange={(v) => update("heroEyebrow", v)}
          placeholder="MLOps · AI Systems · Full-Stack"
        />
        <TextAreaField
          label="Hero Description"
          value={value.heroBio}
          rows={3}
          onChange={(v) => update("heroBio", v)}
        />
        <TagsInput
          label="Hero Focus Domain Pills"
          values={value.heroFocusDomains}
          onChange={(v) => update("heroFocusDomains", v)}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <TextField
            label="Availability Timezone"
            value={value.availabilityTimezone}
            onChange={(v) => update("availabilityTimezone", v)}
            mono
          />
          <NumberField
            label="Available From (Hour 0–23)"
            value={value.availabilityStartHour}
            min={0}
            max={23}
            onChange={(v) => update("availabilityStartHour", v)}
          />
          <NumberField
            label="Available Until (Hour 0–23)"
            value={value.availabilityEndHour}
            min={0}
            max={24}
            onChange={(v) => update("availabilityEndHour", v)}
          />
        </div>
      </div>
    </div>
  );
}

export function SiteSeoEditor({
  value,
  onChange,
}: {
  value: SiteContent;
  onChange: (next: SiteContent) => void;
}) {
  const update = <K extends keyof SiteContent>(k: K, v: SiteContent[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <div className="space-y-5">
      <div className={CARD_CLASS}>
        <h3 className="text-sm font-semibold text-foreground">
          Global Metadata &amp; Domains
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="Site URL"
            value={value.siteUrl}
            onChange={(v) => update("siteUrl", v)}
            mono
          />
          <TextField
            label="Site Host"
            value={value.siteHost}
            onChange={(v) => update("siteHost", v)}
            mono
          />
          <TextField
            label="GitHub Username"
            value={value.githubUsername}
            onChange={(v) => update("githubUsername", v)}
            mono
          />
          <TextField
            label="GitHub Repo (owner/name)"
            value={value.githubRepo}
            onChange={(v) => update("githubRepo", v)}
            mono
          />
          <TextField
            label="GitHub URL"
            value={value.githubUrl}
            onChange={(v) => update("githubUrl", v)}
            mono
          />
          <TextField
            label="LinkedIn URL"
            value={value.linkedinUrl}
            onChange={(v) => update("linkedinUrl", v)}
            mono
          />
        </div>
        <TextField
          label="Default SEO Title"
          value={value.siteTitle}
          onChange={(v) => update("siteTitle", v)}
        />
        <TextAreaField
          label="Default SEO Description"
          value={value.siteDescription}
          rows={3}
          onChange={(v) => update("siteDescription", v)}
        />
      </div>

      <div className={CARD_CLASS}>
        <h3 className="text-sm font-semibold text-foreground">
          Page Subtitles &amp; Footer Copy
        </h3>
        <TextAreaField
          label="Footer Tagline"
          value={value.footerTagline}
          rows={2}
          onChange={(v) => update("footerTagline", v)}
        />
        <TextAreaField
          label="Projects Page Intro (follows project count)"
          value={value.projectsHeadingNote}
          rows={2}
          onChange={(v) => update("projectsHeadingNote", v)}
        />
        <TextAreaField
          label="Achievements Page Subtitle"
          value={value.achievementsHeadingNote}
          rows={2}
          onChange={(v) => update("achievementsHeadingNote", v)}
        />
        <TextAreaField
          label="Certifications Page Subtitle"
          value={value.certificationsHeadingNote}
          rows={2}
          onChange={(v) => update("certificationsHeadingNote", v)}
        />
        <TextAreaField
          label="Blog Page Subtitle"
          value={value.blogHeadingNote}
          rows={2}
          onChange={(v) => update("blogHeadingNote", v)}
        />
      </div>
    </div>
  );
}

export function ExperienceEditor({
  items,
  onChange,
}: {
  items: ExperienceEntry[];
  onChange: (next: ExperienceEntry[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<ExperienceEntry>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Experience"
        onClick={() =>
          onChange([
            {
              company: "",
              role: "",
              date: "",
              location: "India",
              description: "",
              image: "/experience/finvasia-logo.svg",
              skills: [],
              href: "",
            },
            ...items,
          ])
        }
      />

      {items.map((item, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={`${item.role || "Role"} — ${item.company || "Company"}`}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Role"
              value={item.role}
              onChange={(v) => updateAt(idx, { role: v })}
            />
            <TextField
              label="Company"
              value={item.company}
              onChange={(v) => updateAt(idx, { company: v })}
            />
            <TextField
              label="Date Range"
              value={item.date}
              onChange={(v) => updateAt(idx, { date: v })}
              placeholder="July 2026 - Present"
            />
            <TextField
              label="Location"
              value={item.location}
              onChange={(v) => updateAt(idx, { location: v })}
            />
            <TextField
              label="Logo Path / URL"
              value={item.image}
              onChange={(v) => updateAt(idx, { image: v })}
              mono
            />
            <TextField
              label="Company Website URL (optional)"
              value={item.href ?? ""}
              onChange={(v) => updateAt(idx, { href: v })}
              mono
            />
          </div>
          <TextAreaField
            label="Description"
            value={item.description}
            rows={3}
            onChange={(v) => updateAt(idx, { description: v })}
          />
          <TagsInput
            label="Skills"
            values={item.skills}
            onChange={(v) => updateAt(idx, { skills: v })}
          />
        </div>
      ))}
    </div>
  );
}

export function EducationEditor({
  value,
  onChange,
}: {
  value: EducationEntry;
  onChange: (next: EducationEntry) => void;
}) {
  const update = <K extends keyof EducationEntry>(k: K, v: EducationEntry[K]) =>
    onChange({ ...value, [k]: v });

  return (
    <div className={CARD_CLASS}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Institution"
          value={value.institution}
          onChange={(v) => update("institution", v)}
        />
        <TextField
          label="Degree"
          value={value.degree}
          onChange={(v) => update("degree", v)}
        />
        <TextField
          label="Dates"
          value={value.date}
          onChange={(v) => update("date", v)}
        />
        <TextField
          label="Location"
          value={value.location}
          onChange={(v) => update("location", v)}
        />
        <TextField
          label="CGPA / Description"
          value={value.description}
          onChange={(v) => update("description", v)}
        />
        <TextField
          label="Logo Path / URL"
          value={value.image}
          onChange={(v) => update("image", v)}
          mono
        />
        <TextField
          label="Institution Website URL"
          value={value.href ?? ""}
          onChange={(v) => update("href", v)}
          mono
        />
      </div>
      <TagsInput
        label="Coursework / Focus Areas"
        values={value.skills}
        onChange={(v) => update("skills", v)}
      />
    </div>
  );
}

export function ProjectsEditor({
  items,
  onChange,
}: {
  items: ProjectEntry[];
  onChange: (next: ProjectEntry[]) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [query, setQuery] = useState("");

  const safeIdx = Math.min(selectedIdx, Math.max(0, items.length - 1));
  const current = items[safeIdx];

  const updateAt = (idx: number, patch: Partial<ProjectEntry>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  const addProject = () => {
    const newProj: ProjectEntry = {
      title: "New Project",
      href: "#",
      githubUrl: "",
      isPrivate: false,
      dates: "",
      active: true,
      type: "Generative & Agentic AI",
      highlight: "",
      technologies: [],
      description: "",
      contribution: [],
      working: [],
      image: "",
      featured: false,
    };
    onChange([newProj, ...items]);
    setSelectedIdx(0);
  };

  const filtered = items
    .map((p, idx) => ({ p, idx }))
    .filter(
      ({ p }) =>
        !query.trim() ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.type.toLowerCase().includes(query.toLowerCase()),
    );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_1fr]">
      <div className="space-y-3">
        <AddButton label="Add Project" onClick={addProject} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter projects..."
          className="w-full rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-xs text-foreground outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-950/70"
        />
        <div className="max-h-[68vh] divide-y divide-border/70 overflow-y-auto rounded-xl border border-zinc-200/90 bg-white dark:border-white/10 dark:bg-zinc-950/60">
          {filtered.map(({ p, idx }) => (
            <button
              key={`${p.title}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`block w-full p-3 text-left transition-colors cursor-pointer ${
                idx === safeIdx
                  ? "bg-indigo-50 dark:bg-amber-300/10"
                  : "hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-indigo-600 dark:text-amber-300">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate text-xs font-semibold text-foreground">
                  {p.title || "Untitled"}
                </span>
              </div>
              <p className="mt-0.5 truncate pl-5 text-[10px] text-muted-foreground">
                {p.type} {p.featured ? "· Flagship" : ""}
              </p>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className={CARD_CLASS}>
          <ItemToolbar
            title={current.title}
            index={safeIdx}
            total={items.length}
            onMoveUp={() => {
              onChange(moveItem(items, safeIdx, safeIdx - 1));
              setSelectedIdx(Math.max(0, safeIdx - 1));
            }}
            onMoveDown={() => {
              onChange(moveItem(items, safeIdx, safeIdx + 1));
              setSelectedIdx(Math.min(items.length - 1, safeIdx + 1));
            }}
            onDelete={() => {
              const next = items.filter((_, i) => i !== safeIdx);
              onChange(next);
              setSelectedIdx(Math.max(0, safeIdx - 1));
            }}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Title"
              value={current.title}
              onChange={(v) => updateAt(safeIdx, { title: v })}
            />
            <TextField
              label="Category / Type"
              value={current.type}
              onChange={(v) => updateAt(safeIdx, { type: v })}
            />
            <TextField
              label="Highlight Badge"
              value={current.highlight ?? ""}
              onChange={(v) => updateAt(safeIdx, { highlight: v })}
              placeholder="SIH Winner 2024"
            />
            <TextField
              label="Dates"
              value={current.dates}
              onChange={(v) => updateAt(safeIdx, { dates: v })}
              placeholder="Dec 2024"
            />
            <TextField
              label="Live URL"
              value={current.href}
              onChange={(v) => updateAt(safeIdx, { href: v })}
              placeholder="# or https://..."
              mono
            />
            <TextField
              label="GitHub Repo URL"
              value={current.githubUrl ?? ""}
              onChange={(v) => updateAt(safeIdx, { githubUrl: v })}
              mono
            />
            <TextField
              label="Image Path / URL"
              value={current.image ?? ""}
              onChange={(v) => updateAt(safeIdx, { image: v })}
              placeholder="/projects/my-project.jpg"
              mono
            />
            <TextField
              label="Video URL / Path (optional)"
              value={current.video ?? ""}
              onChange={(v) => updateAt(safeIdx, { video: v })}
              mono
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <ToggleField
              label="Flagship / Featured"
              checked={Boolean(current.featured)}
              onChange={(v) => updateAt(safeIdx, { featured: v })}
            />
            <ToggleField
              label="Active"
              checked={Boolean(current.active)}
              onChange={(v) => updateAt(safeIdx, { active: v })}
            />
            <ToggleField
              label="Private Repository"
              checked={Boolean(current.isPrivate)}
              onChange={(v) => updateAt(safeIdx, { isPrivate: v })}
            />
          </div>

          <TextAreaField
            label="Overview Description"
            value={current.description}
            rows={4}
            onChange={(v) => updateAt(safeIdx, { description: v })}
          />

          <TagsInput
            label="Technologies"
            values={current.technologies}
            onChange={(v) => updateAt(safeIdx, { technologies: v })}
          />

          <StringListEditor
            label="My Contribution (bullet points)"
            values={current.contribution}
            onChange={(v) => updateAt(safeIdx, { contribution: v })}
            addLabel="Add bullet"
          />

          <StringListEditor
            label="How It Works (steps)"
            values={current.working}
            onChange={(v) => updateAt(safeIdx, { working: v })}
            addLabel="Add step"
          />
        </div>
      )}
    </div>
  );
}

export function AchievementsEditor({
  items,
  onChange,
}: {
  items: AchievementEntry[];
  onChange: (next: AchievementEntry[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<AchievementEntry>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Achievement"
        onClick={() =>
          onChange([{ title: "", badge: "", description: "" }, ...items])
        }
      />
      {items.map((item, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={item.title}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_180px]">
            <TextField
              label="Title"
              value={item.title}
              onChange={(v) => updateAt(idx, { title: v })}
            />
            <TextField
              label="Badge"
              value={item.badge}
              onChange={(v) => updateAt(idx, { badge: v })}
              placeholder="2025"
            />
          </div>
          <TextAreaField
            label="Description"
            value={item.description}
            rows={2}
            onChange={(v) => updateAt(idx, { description: v })}
          />
        </div>
      ))}
    </div>
  );
}

export function PatentsEditor({
  items,
  onChange,
}: {
  items: PatentEntry[];
  onChange: (next: PatentEntry[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<PatentEntry>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Patent"
        onClick={() =>
          onChange([{ title: "", id: "", status: "Filed Patent" }, ...items])
        }
      />
      {items.map((item, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={item.title}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <TextField
              label="Patent Title"
              value={item.title}
              onChange={(v) => updateAt(idx, { title: v })}
            />
            <TextField
              label="Application / Patent ID"
              value={item.id}
              onChange={(v) => updateAt(idx, { id: v })}
              mono
            />
            <TextField
              label="Status"
              value={item.status}
              onChange={(v) => updateAt(idx, { status: v })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CertificationsEditor({
  items,
  onChange,
}: {
  items: CertificationEntry[];
  onChange: (next: CertificationEntry[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<CertificationEntry>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Certification"
        onClick={() => onChange([{ title: "", issuer: "", date: "" }, ...items])}
      />
      {items.map((item, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={item.title}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <TextField
              label="Title"
              value={item.title}
              onChange={(v) => updateAt(idx, { title: v })}
            />
            <TextField
              label="Issuer"
              value={item.issuer}
              onChange={(v) => updateAt(idx, { issuer: v })}
            />
            <TextField
              label="Date"
              value={item.date}
              onChange={(v) => updateAt(idx, { date: v })}
              placeholder="Apr 2026"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsEditor({
  items,
  onChange,
}: {
  items: SkillGroup[];
  onChange: (next: SkillGroup[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<SkillGroup>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Skill Category"
        onClick={() => onChange([...items, { category: "", items: [] }])}
      />
      {items.map((group, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={group.category}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <TextField
            label="Category Name"
            value={group.category}
            onChange={(v) => updateAt(idx, { category: v })}
          />
          <TagsInput
            label="Skills"
            values={group.items}
            onChange={(v) => updateAt(idx, { items: v })}
          />
        </div>
      ))}
    </div>
  );
}

export function ContactsEditor({
  items,
  onChange,
}: {
  items: ContactItem[];
  onChange: (next: ContactItem[]) => void;
}) {
  const updateAt = (idx: number, patch: Partial<ContactItem>) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <AddButton
        label="Add Contact Link"
        onClick={() =>
          onChange([
            ...items,
            { label: "", href: "https://", aria: "", iconKey: "globe" },
          ])
        }
      />
      {items.map((item, idx) => (
        <div key={idx} className={CARD_CLASS}>
          <ItemToolbar
            title={item.label}
            index={idx}
            total={items.length}
            onMoveUp={() => onChange(moveItem(items, idx, idx - 1))}
            onMoveDown={() => onChange(moveItem(items, idx, idx + 1))}
            onDelete={() => onChange(items.filter((_, i) => i !== idx))}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Label"
              value={item.label}
              onChange={(v) => updateAt(idx, { label: v, aria: v })}
            />
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-foreground">Icon</span>
              <select
                value={item.iconKey}
                onChange={(e) =>
                  updateAt(idx, {
                    iconKey: e.target.value as ContactIconKey,
                  })
                }
                className="w-full rounded-lg border border-zinc-200/90 bg-white px-3 py-2 text-sm text-foreground outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-950/70"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <TextField
            label="URL (https:// or mailto:)"
            value={item.href}
            onChange={(v) => updateAt(idx, { href: v })}
            mono
          />
        </div>
      ))}
    </div>
  );
}

export function ToolsDashboardEditor({
  tools,
  favoriteLanguage,
  scratchGifs,
  onToolsChange,
  onFavChange,
  onGifsChange,
}: {
  tools: ToolItem[];
  favoriteLanguage: ToolItem;
  scratchGifs: string[];
  onToolsChange: (next: ToolItem[]) => void;
  onFavChange: (next: ToolItem) => void;
  onGifsChange: (next: string[]) => void;
}) {
  return (
    <div className="space-y-5">
      <div className={CARD_CLASS}>
        <h3 className="text-sm font-semibold text-foreground">
          Favorite Language / Tool Card
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <TextField
            label="Display Name"
            value={favoriteLanguage.name}
            onChange={(v) => onFavChange({ ...favoriteLanguage, name: v })}
          />
          <TextField
            label="Icon Name (in /public/tools)"
            value={favoriteLanguage.icon}
            onChange={(v) => onFavChange({ ...favoriteLanguage, icon: v })}
            mono
          />
          <ToggleField
            label="Has -dark.svg Variant"
            checked={favoriteLanguage.themeDependent}
            onChange={(v) =>
              onFavChange({ ...favoriteLanguage, themeDependent: v })
            }
          />
        </div>
      </div>

      <div className={CARD_CLASS}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground">
            Tools Marquee ({tools.length})
          </h3>
          <AddButton
            label="Add Tool"
            onClick={() =>
              onToolsChange([
                ...tools,
                { name: "", icon: "python", themeDependent: false },
              ])
            }
          />
        </div>
        <div className="space-y-3">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 rounded-xl border border-border/70 p-3 sm:grid-cols-[1fr_1fr_auto_auto]"
            >
              <TextField
                label="Name"
                value={tool.name}
                onChange={(v) => {
                  const next = [...tools];
                  next[idx] = { ...tool, name: v };
                  onToolsChange(next);
                }}
              />
              <TextField
                label="Icon filename"
                value={tool.icon}
                onChange={(v) => {
                  const next = [...tools];
                  next[idx] = { ...tool, icon: v };
                  onToolsChange(next);
                }}
                mono
              />
              <div className="flex items-end pb-1.5">
                <ToggleField
                  label="-dark"
                  checked={tool.themeDependent}
                  onChange={(v) => {
                    const next = [...tools];
                    next[idx] = { ...tool, themeDependent: v };
                    onToolsChange(next);
                  }}
                />
              </div>
              <div className="flex items-end pb-2">
                <button
                  type="button"
                  onClick={() => onToolsChange(tools.filter((_, i) => i !== idx))}
                  className="rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground hover:border-destructive/50 hover:text-destructive cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={CARD_CLASS}>
        <StringListEditor
          label="Scratch-to-Reveal GIF URLs"
          values={scratchGifs}
          onChange={onGifsChange}
          placeholder="https://media.giphy.com/..."
          addLabel="Add GIF URL"
        />
      </div>
    </div>
  );
}
