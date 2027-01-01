"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  IconAward,
  IconBriefcase2,
  IconBrush,
  IconBulb,
  IconCertificate,
  IconCode,
  IconDatabaseImport,
  IconExternalLink,
  IconLink,
  IconLoader2,
  IconLogout,
  IconPencil,
  IconSchool,
  IconSettings,
  IconTool,
  IconUser,
} from "@tabler/icons-react";
import type {
  BlogPostRecord,
  PortfolioData,
  PortfolioSectionKey,
} from "@/lib/content-types";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { SaveBar } from "@/components/admin/field-controls";
import {
  AchievementsEditor,
  CertificationsEditor,
  ContactsEditor,
  EducationEditor,
  ExperienceEditor,
  PatentsEditor,
  ProfileHeroEditor,
  ProjectsEditor,
  SiteSeoEditor,
  SkillsEditor,
  ToolsDashboardEditor,
} from "@/components/admin/sections-editors";
import { BlogEditor } from "@/components/admin/blog-editor";

type TabId =
  | "profile"
  | "seo"
  | "experience"
  | "education"
  | "projects"
  | "achievements"
  | "patents"
  | "certifications"
  | "skills"
  | "contacts"
  | "tools"
  | "blog";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "profile", label: "Profile & Hero", icon: <IconUser className="h-4 w-4" /> },
  { id: "seo", label: "Site & SEO", icon: <IconSettings className="h-4 w-4" /> },
  { id: "experience", label: "Experience", icon: <IconBriefcase2 className="h-4 w-4" /> },
  { id: "education", label: "Education", icon: <IconSchool className="h-4 w-4" /> },
  { id: "projects", label: "Projects", icon: <IconBrush className="h-4 w-4" /> },
  { id: "achievements", label: "Achievements", icon: <IconAward className="h-4 w-4" /> },
  { id: "patents", label: "Patents", icon: <IconBulb className="h-4 w-4" /> },
  { id: "certifications", label: "Certifications", icon: <IconCertificate className="h-4 w-4" /> },
  { id: "skills", label: "Technical Skills", icon: <IconCode className="h-4 w-4" /> },
  { id: "contacts", label: "Socials & Links", icon: <IconLink className="h-4 w-4" /> },
  { id: "tools", label: "Tools & Dashboard", icon: <IconTool className="h-4 w-4" /> },
  { id: "blog", label: "Blog Posts", icon: <IconPencil className="h-4 w-4" /> },
];

export function AdminStudio({
  username,
  initialData,
  initialPosts,
  postsSeeded,
}: {
  username: string;
  initialData: PortfolioData;
  initialPosts: BlogPostRecord[];
  postsSeeded: boolean;
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [saved, setSaved] = useState<PortfolioData>(initialData);
  const [draft, setDraft] = useState<PortfolioData>(initialData);
  const [posts, setPosts] = useState<BlogPostRecord[]>(initialPosts);
  const [seeded, setSeeded] = useState<boolean>(postsSeeded);

  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const dirtyMap = useMemo<Record<TabId, boolean>>(
    () => ({
      profile: JSON.stringify(draft.site) !== JSON.stringify(saved.site),
      seo: JSON.stringify(draft.site) !== JSON.stringify(saved.site),
      experience: JSON.stringify(draft.experience) !== JSON.stringify(saved.experience),
      education: JSON.stringify(draft.education) !== JSON.stringify(saved.education),
      projects: JSON.stringify(draft.projects) !== JSON.stringify(saved.projects),
      achievements: JSON.stringify(draft.achievements) !== JSON.stringify(saved.achievements),
      patents: JSON.stringify(draft.patents) !== JSON.stringify(saved.patents),
      certifications:
        JSON.stringify(draft.certifications) !== JSON.stringify(saved.certifications),
      skills: JSON.stringify(draft.skills) !== JSON.stringify(saved.skills),
      contacts: JSON.stringify(draft.contacts) !== JSON.stringify(saved.contacts),
      tools:
        JSON.stringify(draft.tools) !== JSON.stringify(saved.tools) ||
        JSON.stringify(draft.favoriteLanguage) !==
          JSON.stringify(saved.favoriteLanguage) ||
        JSON.stringify(draft.scratchGifs) !== JSON.stringify(saved.scratchGifs),
      blog: false,
    }),
    [draft, saved],
  );

  const saveSection = async (key: PortfolioSectionKey, value: unknown) => {
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) throw new Error(json.error || `Failed to save ${key}`);
  };

  const handleSaveCurrentTab = async () => {
    setSaving(true);
    setError(null);
    setSavedMessage(null);
    try {
      switch (activeTab) {
        case "profile":
        case "seo":
          await saveSection("site", draft.site);
          setSaved((s) => ({ ...s, site: draft.site }));
          break;
        case "experience":
          await saveSection("experience", draft.experience);
          setSaved((s) => ({ ...s, experience: draft.experience }));
          break;
        case "education":
          await saveSection("education", draft.education);
          setSaved((s) => ({ ...s, education: draft.education }));
          break;
        case "projects":
          await saveSection("projects", draft.projects);
          setSaved((s) => ({ ...s, projects: draft.projects }));
          break;
        case "achievements":
          await saveSection("achievements", draft.achievements);
          setSaved((s) => ({ ...s, achievements: draft.achievements }));
          break;
        case "patents":
          await saveSection("patents", draft.patents);
          setSaved((s) => ({ ...s, patents: draft.patents }));
          break;
        case "certifications":
          await saveSection("certifications", draft.certifications);
          setSaved((s) => ({ ...s, certifications: draft.certifications }));
          break;
        case "skills":
          await saveSection("skills", draft.skills);
          setSaved((s) => ({ ...s, skills: draft.skills }));
          break;
        case "contacts":
          await saveSection("contacts", draft.contacts);
          setSaved((s) => ({ ...s, contacts: draft.contacts }));
          break;
        case "tools":
          await Promise.all([
            saveSection("tools", draft.tools),
            saveSection("favorite_language", draft.favoriteLanguage),
            saveSection("scratch_gifs", draft.scratchGifs),
          ]);
          setSaved((s) => ({
            ...s,
            tools: draft.tools,
            favoriteLanguage: draft.favoriteLanguage,
            scratchGifs: draft.scratchGifs,
          }));
          break;
        default:
          break;
      }
      setSavedMessage("Saved & live site revalidated");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setDraft(saved);
    setError(null);
    setSavedMessage(null);
  };

  const handleSeedDatabase = async () => {
    if (
      !window.confirm(
        "Import all default portfolio sections and repo Markdown blog posts into Supabase Postgres? Existing keys will be overwritten with defaults.",
      )
    ) {
      return;
    }

    setSeeding(true);
    setError(null);
    setSavedMessage(null);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const json = (await res.json()) as {
        error?: string;
        sectionsSeeded?: number;
        postsSeeded?: number;
      };
      if (!res.ok) throw new Error(json.error || "Seed failed");

      setSeeded(true);
      setSavedMessage(
        `Seeded ${json.sectionsSeeded ?? 0} sections & ${json.postsSeeded ?? 0} blog posts`,
      );
      window.location.reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to seed database");
    } finally {
      setSeeding(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      const supabase = createSupabaseBrowserClient();
      await supabase.auth.signOut();
      router.push("/admin/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  const activeLabel = TABS.find((t) => t.id === activeTab)?.label ?? "";

  return (
    <div className="relative z-10 min-h-screen px-4 pb-20 pt-24 sm:px-8 sm:pt-28">
      <div className="mx-auto max-w-7xl">
        {/* Top Bar */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-zinc-950/75 dark:backdrop-blur-xl">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-amber-300">
              Admin Control Center
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Portfolio CMS
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Signed in via GitHub as{" "}
              <span className="font-mono font-medium text-foreground">
                @{username}
              </span>{" "}
              · Live Postgres sync
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSeedDatabase}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-secondary disabled:opacity-50 cursor-pointer"
            >
              {seeding ? (
                <IconLoader2 className="h-4 w-4 animate-spin" />
              ) : (
                <IconDatabaseImport className="h-4 w-4" />
              )}
              {seeding ? "Seeding..." : "Seed Defaults"}
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-secondary"
            >
              <IconExternalLink className="h-4 w-4" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/30 px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50 cursor-pointer"
            >
              <IconLogout className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[235px_1fr] lg:items-start">
          {/* Sidebar Navigation */}
          <nav
            aria-label="Admin sections"
            className="flex flex-row gap-1 overflow-x-auto rounded-2xl border border-zinc-200/90 bg-white p-2 lg:sticky lg:top-24 lg:flex-col dark:border-white/10 dark:bg-zinc-950/75"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              const isDirty = dirtyMap[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError(null);
                    setSavedMessage(null);
                  }}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-indigo-50 text-indigo-700 dark:bg-amber-300/15 dark:text-amber-200"
                      : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    {tab.icon}
                    {tab.label}
                  </span>
                  {isDirty && (
                    <span
                      title="Unsaved changes"
                      className="h-2 w-2 rounded-full bg-amber-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Main Editor Area */}
          <main className="min-w-0 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                {activeLabel}
              </h2>
              {activeTab === "blog" && (
                <span className="font-mono text-xs text-muted-foreground">
                  {posts.length} posts
                </span>
              )}
            </div>

            {activeTab === "profile" && (
              <ProfileHeroEditor
                value={draft.site}
                onChange={(site) => setDraft({ ...draft, site })}
              />
            )}
            {activeTab === "seo" && (
              <SiteSeoEditor
                value={draft.site}
                onChange={(site) => setDraft({ ...draft, site })}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceEditor
                items={draft.experience}
                onChange={(experience) => setDraft({ ...draft, experience })}
              />
            )}
            {activeTab === "education" && (
              <EducationEditor
                value={draft.education}
                onChange={(education) => setDraft({ ...draft, education })}
              />
            )}
            {activeTab === "projects" && (
              <ProjectsEditor
                items={draft.projects}
                onChange={(projects) => setDraft({ ...draft, projects })}
              />
            )}
            {activeTab === "achievements" && (
              <AchievementsEditor
                items={draft.achievements}
                onChange={(achievements) => setDraft({ ...draft, achievements })}
              />
            )}
            {activeTab === "patents" && (
              <PatentsEditor
                items={draft.patents}
                onChange={(patents) => setDraft({ ...draft, patents })}
              />
            )}
            {activeTab === "certifications" && (
              <CertificationsEditor
                items={draft.certifications}
                onChange={(certifications) =>
                  setDraft({ ...draft, certifications })
                }
              />
            )}
            {activeTab === "skills" && (
              <SkillsEditor
                items={draft.skills}
                onChange={(skills) => setDraft({ ...draft, skills })}
              />
            )}
            {activeTab === "contacts" && (
              <ContactsEditor
                items={draft.contacts}
                onChange={(contacts) => setDraft({ ...draft, contacts })}
              />
            )}
            {activeTab === "tools" && (
              <ToolsDashboardEditor
                tools={draft.tools}
                favoriteLanguage={draft.favoriteLanguage}
                scratchGifs={draft.scratchGifs}
                onToolsChange={(tools) => setDraft({ ...draft, tools })}
                onFavChange={(favoriteLanguage) =>
                  setDraft({ ...draft, favoriteLanguage })
                }
                onGifsChange={(scratchGifs) =>
                  setDraft({ ...draft, scratchGifs })
                }
              />
            )}
            {activeTab === "blog" && (
              <BlogEditor
                initialPosts={posts}
                seeded={seeded}
                onPostsChange={setPosts}
              />
            )}

            {activeTab !== "blog" && (
              <SaveBar
                dirty={dirtyMap[activeTab]}
                saving={saving}
                savedMessage={savedMessage}
                error={error}
                onSave={handleSaveCurrentTab}
                onReset={handleDiscard}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
