"use client";

import React, { useState } from "react";
import {
  IconCheck,
  IconEye,
  IconLoader2,
  IconPencil,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import type { BlogPostRecord } from "@/lib/content-types";
import {
  TagsInput,
  TextAreaField,
  TextField,
  ToggleField,
} from "@/components/admin/field-controls";

function createEmptyPost(): BlogPostRecord {
  return {
    slug: "",
    title: "",
    description: "",
    date: new Date().toISOString().slice(0, 10),
    tags: [],
    image: "",
    imageAlt: "",
    content: "## Overview\n\nWrite your article in Markdown...",
    published: true,
  };
}

export function BlogEditor({
  initialPosts,
  seeded,
  onPostsChange,
}: {
  initialPosts: BlogPostRecord[];
  seeded: boolean;
  onPostsChange: (posts: BlogPostRecord[]) => void;
}) {
  const [posts, setPosts] = useState<BlogPostRecord[]>(initialPosts);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [draft, setDraft] = useState<BlogPostRecord>(
    initialPosts[0] ?? createEmptyPost(),
  );
  const [isNew, setIsNew] = useState<boolean>(initialPosts.length === 0);
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [previewHtml, setPreviewHtml] = useState<string>("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const selectPost = (idx: number) => {
    setSelectedIdx(idx);
    setDraft(posts[idx]);
    setIsNew(false);
    setError(null);
    setStatus(null);
    setMode("write");
  };

  const handleNew = () => {
    setDraft(createEmptyPost());
    setIsNew(true);
    setSelectedIdx(-1);
    setError(null);
    setStatus(null);
    setMode("write");
  };

  const loadPreview = async () => {
    setMode("preview");
    setPreviewLoading(true);
    try {
      const res = await fetch("/api/admin/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: draft.content }),
      });
      const json = (await res.json()) as { html?: string; error?: string };
      if (!res.ok) throw new Error(json.error || "Preview failed");
      setPreviewHtml(json.html ?? "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to render preview");
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setStatus(null);
    try {
      const isCreate = isNew || !draft.id;
      const endpoint = isCreate
        ? "/api/admin/posts"
        : `/api/admin/posts/${draft.id}`;
      const res = await fetch(endpoint, {
        method: isCreate ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const json = (await res.json()) as {
        post?: BlogPostRecord;
        error?: string;
      };
      if (!res.ok || !json.post) {
        throw new Error(json.error || "Failed to save blog post");
      }

      const saved = json.post;
      let nextPosts: BlogPostRecord[];
      if (isCreate) {
        nextPosts = [saved, ...posts];
        setSelectedIdx(0);
      } else {
        nextPosts = posts.map((p) => (p.id === saved.id ? saved : p));
      }
      setPosts(nextPosts);
      onPostsChange(nextPosts);
      setDraft(saved);
      setIsNew(false);
      setStatus("Blog post published & live cache updated");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!draft.id) {
      handleNew();
      return;
    }
    if (!window.confirm(`Delete "${draft.title}" permanently?`)) return;

    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/posts/${draft.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Failed to delete post");

      const nextPosts = posts.filter((p) => p.id !== draft.id);
      setPosts(nextPosts);
      onPostsChange(nextPosts);
      if (nextPosts.length > 0) {
        setSelectedIdx(0);
        setDraft(nextPosts[0]);
        setIsNew(false);
      } else {
        handleNew();
      }
      setStatus("Post deleted");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete post");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-5">
      {!seeded && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
          Showing existing repo Markdown posts. Click{" "}
          <strong>Seed Database</strong> in the sidebar to import all sections
          and blog posts into Supabase Postgres for editing.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr]">
        {/* Post List */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleNew}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-400/60 bg-indigo-50/60 px-3 py-2.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100/70 dark:border-amber-300/35 dark:bg-amber-300/10 dark:text-amber-200 dark:hover:bg-amber-300/15 cursor-pointer"
          >
            <IconPlus className="h-4 w-4" />
            New Blog Post
          </button>

          <div className="divide-y divide-border/70 rounded-xl border border-zinc-200/90 bg-white dark:border-white/10 dark:bg-zinc-950/60">
            {posts.map((post, idx) => {
              const active = !isNew && idx === selectedIdx;
              return (
                <button
                  key={post.id ?? post.slug}
                  type="button"
                  onClick={() => selectPost(idx)}
                  className={`block w-full p-3 text-left transition-colors cursor-pointer first:rounded-t-xl last:rounded-b-xl ${
                    active
                      ? "bg-indigo-50 dark:bg-amber-300/10"
                      : "hover:bg-zinc-50 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-semibold text-foreground">
                      {post.title}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        post.published
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-zinc-200 text-zinc-700 dark:bg-white/10 dark:text-zinc-300"
                      }`}
                    >
                      {post.published ? "Live" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[10px] text-muted-foreground">
                    {post.date} · /{post.slug}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Post Editor */}
        <div className="space-y-4 rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-white/10 dark:bg-zinc-950/60">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Title"
              value={draft.title}
              onChange={(title) => setDraft({ ...draft, title })}
              placeholder="Post title"
            />
            <TextField
              label="Slug (URL path)"
              value={draft.slug}
              onChange={(slug) => setDraft({ ...draft, slug })}
              placeholder="auto-generated-from-title"
              mono
            />
            <TextField
              label="Date"
              type="date"
              value={draft.date}
              onChange={(date) => setDraft({ ...draft, date })}
            />
            <ToggleField
              label="Published"
              checked={draft.published}
              onChange={(published) => setDraft({ ...draft, published })}
              description="Uncheck to save as a hidden draft"
            />
          </div>

          <TextAreaField
            label="Description (SEO & preview)"
            value={draft.description}
            rows={2}
            onChange={(description) => setDraft({ ...draft, description })}
            placeholder="Concise one-sentence summary"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              label="Cover Image URL / Path"
              value={draft.image}
              onChange={(image) => setDraft({ ...draft, image })}
              placeholder="/blog/my-post.svg or https://..."
              mono
            />
            <TextField
              label="Cover Image Alt Text"
              value={draft.imageAlt}
              onChange={(imageAlt) => setDraft({ ...draft, imageAlt })}
              placeholder="Describe the cover image"
            />
          </div>

          <TagsInput
            label="Tags"
            values={draft.tags}
            onChange={(tags) => setDraft({ ...draft, tags })}
            placeholder="Add tag (Enter)"
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">
                Markdown Content
              </span>
              <div className="inline-flex rounded-lg border border-border p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setMode("write")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                    mode === "write"
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  <IconPencil className="h-3.5 w-3.5" />
                  Write
                </button>
                <button
                  type="button"
                  onClick={loadPreview}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                    mode === "preview"
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  <IconEye className="h-3.5 w-3.5" />
                  Preview
                </button>
              </div>
            </div>

            {mode === "write" ? (
              <textarea
                rows={16}
                value={draft.content}
                onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                className="w-full rounded-xl border border-zinc-200/90 bg-white p-3 font-mono text-xs leading-6 text-foreground outline-none focus:border-indigo-500 dark:border-white/10 dark:bg-zinc-950/80 dark:focus:border-amber-300/60"
              />
            ) : (
              <div className="min-h-[320px] rounded-xl border border-zinc-200/90 bg-white p-5 dark:border-white/10 dark:bg-zinc-950/80">
                {previewLoading ? (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <IconLoader2 className="h-4 w-4 animate-spin" />
                    Rendering Markdown preview...
                  </div>
                ) : (
                  <article
                    className="prose prose-neutral dark:prose-invert max-w-none prose-sm"
                    dangerouslySetInnerHTML={{ __html: previewHtml }}
                  />
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
            <div className="text-xs">
              {error ? (
                <span className="font-medium text-destructive">{error}</span>
              ) : status ? (
                <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                  <IconCheck className="h-4 w-4" />
                  {status}
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              {!isNew && draft.id && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting || saving}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-destructive/40 px-3 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10 disabled:opacity-50 cursor-pointer"
                >
                  <IconTrash className="h-3.5 w-3.5" />
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 dark:bg-amber-300 dark:text-zinc-950 dark:hover:bg-amber-200 cursor-pointer"
              >
                {saving && <IconLoader2 className="h-3.5 w-3.5 animate-spin" />}
                {saving
                  ? "Saving..."
                  : isNew || !draft.id
                    ? "Create Post"
                    : "Save Post"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
