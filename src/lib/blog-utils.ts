// Pure utilities shared between server-side blog loading and client-side
// rendering. No Node-only imports here, this file must be safe to import
// from "use client" components.

import GithubSlugger from "github-slugger";

export interface Heading {
  level: number;
  text: string;
  slug: string;
}

export function createSlugger() {
  return new GithubSlugger();
}

export function slugify(text: string): string {
  const slugger = new GithubSlugger();
  return slugger.slug(text);
}
