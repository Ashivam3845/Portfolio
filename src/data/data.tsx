import { IconHome, IconBrandGithub, IconBrush, IconBriefcase2, IconBrandLinkedin, IconMail, IconPencil } from "@tabler/icons-react"

export interface ExperienceEntry {
  image: string;
  company: string;
  role: string;
  date: string;
  description: string;
  location: string;
  skills: string[];
  href?: string;
}

export interface ProjectEntry {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  type: string;
  technologies: string[];
  description: string;
  image?: string;
  video?: string;
  thumbnail?: string;
}

export const data = {
  experience: [
    {
      image: "/experience/greyb-logo.png",
      company: "GreyB Analytics Pvt. Ltd.",
      role: "Jr. Research Analyst (Intern)",
      date: "Aug 2025 - Dec 2025",
      description: "Conducted prior art searches and patent invalidation studies; drafted detailed reports and claim charts mapping patent claims against prior art references. Collaborated with senior analysts to formulate search strategies and refine keyword strings for database queries.",
      location: "India",
      skills: ["Data Analytics", "Prior Art Search", "Patent Invalidation"],
    },
    {
      image: "/experience/voizmed-logo.png",
      company: "Voizmed Pharma Private Limited",
      role: "Executive-IT & Support (Intern)",
      date: "April 2024 - July 2025",
      description: "Developed web interfaces for industry applications, enhancing production efficiency and streamlining product promotion. Applied technical solutions to support business operations and optimize workflow processes.",
      location: "India",
      skills: ["IT Support", "Web Development", "Business Operations"],
    }
  ] as ExperienceEntry[],

  projects: [
    {
      title: "Jatayu: Autonomous Rescue Drone",
      href: "#",
      dates: "Dec 2024",
      active: true,
      type: "Hardware & Software",
      technologies: ["Python", "Edge Computing", "Computer Vision", "Machine Learning"],
      description: "Developed a disaster management system using edge computing to detect victims in real-time during disasters. Received Rs.1 lakh from the Government of India for minimizing casualties and increasing rescue efficiency.",
      image: "/projects/jatayu.jpg",
    },
    {
      title: "FinFlow AI",
      href: "#",
      dates: "April 2026",
      active: true,
      type: "Web Application",
      technologies: ["Next.js", "FastAPI", "Google Gemini", "Tailwind CSS"],
      description: "A Gen-Z-focused financial super-app featuring a virtual recurring deposit vault and automated wealth-building insights.",
      image: "/projects/finflow.jpg", 
    },
    {
      title: "Quality Control System Textile Materials",
      href: "#",
      dates: "2024",
      active: true,
      type: "AI System",
      technologies: ["TensorFlow", "PyTorch", "Python", "Computer Vision"],
      description: "Built an AI-driven defect detection system using TensorFlow & PyTorch for fabric manufacturing, integrating high-resolution cameras with a real-time dashboard.",
      image: "/projects/quality-control.jpg",
    },
    {
      title: "Legal AI Intelligence Assistant",
      href: "#",
      dates: "April 2026",
      active: true,
      type: "Web Application",
      technologies: ["React", "Vite", "Vanilla CSS", "LLMs"],
      description: "A professional co-pilot dashboard to assist advocates in summarizing documents and retrieving legal precedents.",
      image: "/projects/legal-ai.jpg",
    }
  ] as ProjectEntry[],

  contact : [
    {
      href: "mailto:ashivam179@gmail.com",
      label: "Email",
      icon: <IconMail className="h-5 w-5" />,
      aria: "Email",
    },
    {
      href: "https://linkedin.com/in/ashivam179",
      label: "LinkedIn",
      icon: <IconBrandLinkedin className="h-5 w-5" />,
      aria: "LinkedIn",
    },
    {
      href: "https://github.com/Ashivam3845",
      label: "GitHub",
      icon: <IconBrandGithub className="h-5 w-5" />,
      aria: "GitHub",
    },
  ],

  nav : [
    {
      name: "Home",
      link: "hero",
      icon: <IconHome className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Projects",
      link: "projects",
      icon: <IconBrush className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />
    },
    {
      name: "Experience",
      link: "experience",
      icon: <IconBriefcase2 className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Blog",
      link: "/blog",
      icon: <IconPencil className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
  ],

  favoriteLanguage : [
    {
      name: "Python",
      icon: "python",
      themeDependent: false,
    }
  ],

  scratchGifs: [
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXJld3JyYXo1Z3d1Nnh1ZzFxbXU3ZzV5N3JiamNsa3ByMHBvam1vaiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/eOjuCYIGqXSqfBy0MX/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aGh0YmFybmt1d3d4ZGY0c2lyMDhmcTlnMTBkanozNGxuangydjluaSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/AEDD6xjlOxNMgFsUmA/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWdnMDcycTF1ejAyNm1yamVuMTZpZTcxd3UwemhxbzcweGVsMDl5aSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/LqgrTA39s77U8JKhJd/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTY3c293N2VhdDFsMmFkdG85MGpjcnRrd2xybHUwZnI2dGdwdnpzYSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/xYPdnwsRPZDhCxXvOi/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXZjdjljYzM0NzhoOHNjajZldDQ2ZzU5YTF5MTExOXQxbGdpdjAxZSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/20JY76TfKAhR20SfJu/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YXZjdjljYzM0NzhoOHNjajZldDQ2ZzU5YTF5MTExOXQxbGdpdjAxZSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/MxZKME5mbgeXckKp14/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Y2N2FvYTl6bTkxeGlzanpxNmJrOXh1bXBuY3gyY2ljeHpweWVlMSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/d9UAwX6gd6d3zYrTF5/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3amtteDRyNWx4OHpmODVlMXo3YnBlczd3dGRoMWVlcWE5MzJxMjA2cyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/kimWBtJDjWcwFH2nRB/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTNtcmFyajY4MzNldzVkanU5dHNzdTBnaWJibmo0d2wycm5xOWRzZCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/GPWKoHhTMmjTYqOTVG/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NzAwZmVqd2tyM2t4c28xZHprem00dzR3bW9vZDZ2d2FzZDV5dTkxNiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/wMQTobBKTpmg5TLuZ5/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZmdtbDAxdjY3b2I2cm1naXRraGhpMm95MzA1dXkzank3dXg0MGcybSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/yrYcBBMG9F9tLwSDrM/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dXIxaXR2dzFhenZieXo1N2F0c2NpZmNza2ZwbnZpbm5vNHZ4ZWFwbyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/LIcwKtctRdCtPaaaNO/giphy.gif",
    "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb3FqaHAwa2d1ZHB4ZTIwMXlka2FrNGNrbHRlamJxZ3AzbXVzdHpqMCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/UmbybxMJ3sRvKBV5qw/giphy.gif",
  ],

  tools: [
    { name: "Python", icon: "python", themeDependent: false },
    { name: "TypeScript", icon: "typescript", themeDependent: false },
    { name: "JavaScript", icon: "javascript", themeDependent: false },
    { name: "React", icon: "react", themeDependent: false },
    { name: "Next.js", icon: "nextjs", themeDependent: true },
    { name: "Node.js", icon: "nodejs", themeDependent: false },
    { name: "Tailwind CSS", icon: "tailwind", themeDependent: false },
    { name: "SQL", icon: "sql", themeDependent: false },
    { name: "MongoDB", icon: "mongodb", themeDependent: false },
    { name: "Express", icon: "express", themeDependent: false },
    { name: "Docker", icon: "docker", themeDependent: false },
    { name: "Git", icon: "git", themeDependent: false },
    { name: "GitHub", icon: "github", themeDependent: true },
    { name: "C++", icon: "cpp", themeDependent: false },
    { name: "C", icon: "c", themeDependent: false },
    { name: "Rust", icon: "rust", themeDependent: true },
    { name: "HTML", icon: "html", themeDependent: false },
    { name: "CSS", icon: "css", themeDependent: false },
    { name: "Azure", icon: "azure", themeDependent: false },
    { name: "Figma", icon: "figma", themeDependent: false },
    { name: "VS Code", icon: "vscode", themeDependent: false },
    { name: "React Native", icon: "reactnative", themeDependent: false },
    { name: "Expo", icon: "expo", themeDependent: true },
    { name: "Tauri", icon: "tauri", themeDependent: false },
  ],
  sunsets: [
    {
      src: "/sunsets/sunset-01.webp",
      alt: "View from a rocky summit over a forested valley under a hazy evening sky",
    },
    {
      src: "/sunsets/sunset-02.webp",
      alt: "Golden grassy hillside at dusk beneath a pink and orange gradient sky",
    },
    {
      src: "/sunsets/sunset-03.webp",
      alt: "Dirt trail crossing a grassy hilltop toward rolling hills at sunset",
    },
    {
      src: "/sunsets/sunset-04.webp",
      alt: "Sun setting behind a treeline beyond a field of tall golden grass",
    },
    {
      src: "/sunsets/sunset-05.webp",
      alt: "Lone pine standing against fog-covered green hills",
    },
    {
      src: "/sunsets/sunset-06.webp",
      alt: "Highway curving through green coastal hills shrouded in fog",
    },
    {
      src: "/sunsets/sunset-07.webp",
      alt: "Sun setting over hazy hills beyond a sunlit grassy meadow",
    },
    {
      src: "/sunsets/sunset-08.webp",
      alt: "Hilltop view over a turquoise bay and small islands under a bright blue sky",
    },
    {
      src: "/sunsets/sunset-09.webp",
      alt: "Sun setting behind island hills beside roadside palm trees",
    },
    {
      src: "/sunsets/sunset-10.webp",
      alt: "Wading into a calm turquoise bay toward a sailboat at golden hour",
    },
  ]
};