import type {
  AchievementEntry,
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  PatentEntry,
  ProjectEntry,
  SkillGroup,
} from "@/data/data";
import { data } from "@/data/data";
import {
  GITHUB_REPO,
  GITHUB_URL,
  GITHUB_USERNAME,
  LINKEDIN_URL,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_HOST,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

export type ContactIconKey =
  | "mail"
  | "linkedin"
  | "github"
  | "globe"
  | "x"
  | "instagram"
  | "youtube";

export interface ContactItem {
  label: string;
  href: string;
  aria: string;
  iconKey: ContactIconKey;
}

export interface ToolItem {
  name: string;
  icon: string;
  themeDependent: boolean;
}

export interface SiteContent {
  name: string;
  firstName: string;
  lastName: string;
  title: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  siteUrl: string;
  siteHost: string;
  siteTitle: string;
  siteDescription: string;
  githubUsername: string;
  githubRepo: string;
  githubUrl: string;
  linkedinUrl: string;
  heroEyebrow: string;
  heroBio: string;
  heroFocusDomains: string[];
  availabilityTimezone: string;
  availabilityStartHour: number;
  availabilityEndHour: number;
  footerTagline: string;
  dashboardLocationLabel: string;
  projectsHeadingNote: string;
  achievementsHeadingNote: string;
  certificationsHeadingNote: string;
  blogHeadingNote: string;
}

export interface PortfolioData {
  site: SiteContent;
  experience: ExperienceEntry[];
  education: EducationEntry;
  projects: ProjectEntry[];
  patents: PatentEntry[];
  achievements: AchievementEntry[];
  certifications: CertificationEntry[];
  skills: SkillGroup[];
  contacts: ContactItem[];
  tools: ToolItem[];
  favoriteLanguage: ToolItem;
  scratchGifs: string[];
}

export interface BlogPostRecord {
  id?: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
  imageAlt: string;
  content: string;
  published: boolean;
  updatedAt?: string;
}

export const PORTFOLIO_SECTION_KEYS = [
  "site",
  "experience",
  "education",
  "projects",
  "patents",
  "achievements",
  "certifications",
  "skills",
  "contacts",
  "tools",
  "favorite_language",
  "scratch_gifs",
] as const;

export type PortfolioSectionKey = (typeof PORTFOLIO_SECTION_KEYS)[number];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  name: SITE_NAME,
  firstName: "Shivam",
  lastName: "Aggarwal",
  title: data.profile.title,
  summary: data.profile.summary,
  email: SITE_EMAIL,
  phone: data.profile.phone,
  location: data.profile.location,
  siteUrl: SITE_URL,
  siteHost: SITE_HOST,
  siteTitle: SITE_TITLE,
  siteDescription: SITE_DESCRIPTION,
  githubUsername: GITHUB_USERNAME,
  githubRepo: GITHUB_REPO,
  githubUrl: GITHUB_URL,
  linkedinUrl: LINKEDIN_URL,
  heroEyebrow: "MLOps · AI Systems · Full-Stack",
  heroBio:
    "Computer Science Graduated specializing in AI with hands-on experience in MLOps, ML pipelines, and scalable full-stack products. Smart India Hackathon winner and holder of three filed patents.",
  heroFocusDomains: [
    "MLOps & Pipelines",
    "Computer Vision",
    "3 Filed Patents",
    "Full-Stack Systems",
  ],
  availabilityTimezone: "Asia/Kolkata",
  availabilityStartHour: 8,
  availabilityEndHour: 22,
  footerTagline:
    "AI & Software Engineer building intelligent, scalable full-stack systems and expressive interfaces.",
  dashboardLocationLabel: "Haryana, India → Bangalore, India",
  projectsHeadingNote:
    "engineered systems spanning autonomous rescue drones, edge computer vision, generative & agentic AI, fintech production platforms, and full-stack automation.",
  achievementsHeadingNote:
    "National hackathon wins, problem-solving milestones, and filed intellectual property across disaster robotics and smart systems.",
  certificationsHeadingNote:
    "Courses, credentials, and core technical competencies across Generative AI, data analytics, MLOps, and full-stack development.",
  blogHeadingNote:
    "Thoughts on software engineering, design, and things I find interesting.",
};

function labelToIconKey(label: string): ContactIconKey {
  const lower = label.toLowerCase();
  if (lower.includes("mail")) return "mail";
  if (lower.includes("linkedin")) return "linkedin";
  if (lower.includes("github")) return "github";
  if (lower.includes("instagram")) return "instagram";
  if (lower.includes("youtube")) return "youtube";
  if (lower === "x" || lower.includes("twitter")) return "x";
  return "globe";
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  site: DEFAULT_SITE_CONTENT,
  experience: data.experience,
  education: data.education,
  projects: data.projects,
  patents: data.patents,
  achievements: data.achievements,
  certifications: data.certifications,
  skills: data.skills,
  contacts: data.contact.map((c) => ({
    label: c.label,
    href: c.href,
    aria: c.aria,
    iconKey: labelToIconKey(c.label),
  })),
  tools: data.tools,
  favoriteLanguage: data.favoriteLanguage[0] ?? {
    name: "Python",
    icon: "python",
    themeDependent: false,
  },
  scratchGifs: data.scratchGifs,
};

export const SECTION_KEY_TO_FIELD: Record<PortfolioSectionKey, keyof PortfolioData> = {
  site: "site",
  experience: "experience",
  education: "education",
  projects: "projects",
  patents: "patents",
  achievements: "achievements",
  certifications: "certifications",
  skills: "skills",
  contacts: "contacts",
  tools: "tools",
  favorite_language: "favoriteLanguage",
  scratch_gifs: "scratchGifs",
};
