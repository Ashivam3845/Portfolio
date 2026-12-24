import { IconHome, IconBrandGithub, IconBrush, IconBriefcase2, IconBrandLinkedin, IconMail, IconPencil, IconTrophy, IconCertificate } from "@tabler/icons-react"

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

export interface EducationEntry {
  image: string;
  institution: string;
  degree: string;
  date: string;
  description: string;
  location: string;
  skills: string[];
  href?: string;
}

export interface ProjectEntry {
  title: string;
  href: string;
  githubUrl?: string;
  dates: string;
  active: boolean;
  type: string;
  technologies: string[];
  description: string;
  contribution: string[];
  working: string[];
  image?: string;
  video?: string;
  thumbnail?: string;
  featured?: boolean;
}

export interface PatentEntry {
  title: string;
  id: string;
  status: string;
}

export interface AchievementEntry {
  title: string;
  description: string;
  badge: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  date: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const data = {
  profile: {
    name: "Shivam Aggarwal",
    title: "Computer Science Engineer | AI Specialization",
    email: "ashivam179@gmail.com",
    phone: "+91 70158-09456",
    location: "Kalka, Haryana, India",
    github: "https://github.com/Ashivam3845",
    linkedin: "https://linkedin.com/in/ashivam179",
    summary:
      "Computer Science graduate specializing in Artificial Intelligence with hands-on experience in Software Development, MLOps, and Machine Learning. Winner of Smart India Hackathon and holder of three filed patents.",
  },

  experience: [
    {
      image: "/experience/finvasia-logo.svg",
      company: "Finvasia",
      role: "Junior MLOps (Intern)",
      date: "July 2026 - Present",
      description:
        "Managed and maintained end-to-end ML pipelines and the product codebase, ensuring reliable deployments, seamless workflow execution, and efficient integration of new features. Monitored production logs, diagnosed pipeline failures, and resolved deployment issues to ensure the stability, performance, and availability of ML applications.",
      location: "India",
      skills: ["MLOps", "ML Pipelines", "Model Deployment", "CI/CD", "Docker"],
    },
    {
      image: "/experience/greyb-logo.png",
      company: "GreyB Analytics Pvt. Ltd.",
      role: "Jr. Research Analyst (Intern)",
      date: "Aug 2025 - Dec 2025",
      description:
        "Conducted prior art searches and patent invalidation studies; drafted detailed reports and claim charts mapping patent claims against prior art references. Collaborated with senior analysts to formulate search strategies and refine keyword strings for database queries.",
      location: "India",
      skills: ["Data Analytics", "Prior Art Search", "Patent Invalidation"],
    },
    {
      image: "/experience/voizmed-logo.png",
      company: "Voizmed Pharma Private Limited",
      role: "Executive-IT & Support (Intern)",
      date: "April 2024 - July 2025",
      description:
        "Developed web interfaces for industry applications, enhancing production efficiency and streamlining product promotion. Applied technical solutions to support business operations and optimize workflow processes.",
      location: "India",
      skills: ["IT Support", "Web Development", "Business Operations"],
    }
  ] as ExperienceEntry[],

  education: {
    image: "/experience/chitkara_logo.png",
    institution: "Chitkara University",
    degree: "B.E. Computer Science (AI Specialization)",
    date: "Aug 2022 - Aug 2026",
    description: "CGPA: 8.56 / 10",
    location: "Rajpura, Punjab",
    skills: ["AI & ML", "DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    href: "https://www.chitkara.edu.in/",
  } as EducationEntry,

  projects: [
    {
      title: "Jatayu: Autonomous Rescue Drone",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "Dec 2024",
      active: true,
      type: "SIH Winner 2024",
      featured: true,
      technologies: ["Python", "Edge Computing", "Computer Vision", "Machine Learning"],
      description:
        "Developed a disaster management system using edge computing to detect victims in real-time during disasters. Received Rs. 1 lakh from the Government of India for minimizing casualties and increasing rescue efficiency.",
      contribution: [
        "Designed and implemented the real-time edge computer vision pipeline for human/victim detection across rugged disaster zones.",
        "Optimized lightweight ML inference models to run reliably on constrained onboard drone hardware without cloud latency.",
        "Co-led the Smart India Hackathon 2024 winning system architecture and live field demonstration (awarded ₹1 Lakh by the Government of India).",
      ],
      working: [
        "Onboard optical and thermal camera feeds capture continuous aerial video during autonomous search sweeps.",
        "Edge-deployed ML models inspect incoming frames locally on the drone to detect victims and terrain hazards in real time.",
        "Detected victim locations, bounding boxes, and GPS telemetry are transmitted immediately to rescue teams for rapid dispatch.",
      ],
      image: "/projects/jatayu.jpg",
    },
    {
      title: "AI-Based Textile Defect Detection System",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "2024",
      active: true,
      type: "Industrial Application",
      technologies: ["TensorFlow", "PyTorch", "Python", "Computer Vision"],
      description:
        "Built an AI-driven defect detection system using TensorFlow & PyTorch for fabric manufacturing, integrating high-resolution cameras with a real-time dashboard. Automated sorting to enhance production efficiency and reduce manual inspection.",
      contribution: [
        "Trained and evaluated deep learning models using TensorFlow and PyTorch to detect and localize weave tears, snags, and fabric defects.",
        "Integrated high-resolution industrial camera streams with a real-time quality monitoring dashboard.",
        "Engineered automated defect alerting and sorting workflows to boost factory throughput and reduce manual inspection.",
      ],
      working: [
        "High-resolution overhead cameras continuously scan manufactured fabric rolls moving across factory rollers.",
        "Computer vision models analyze surface weave geometry frame by frame to isolate tears, holes, and structural flaws.",
        "Flagged defects appear instantly on the operator dashboard and trigger automated sorting signals on the line.",
      ],
      image: "/projects/textile-defect.jpg",
    },
    {
      title: "AniSense: Behavioral Analysis AI",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Research Project",
      technologies: ["Python", "Machine Learning", "Computer Vision", "Data Visualization"],
      description:
        "Designed an ML-driven system to analyze animal behavior in controlled environments. Facilitated data visualization pipelines for biological and environmental impact research.",
      contribution: [
        "Built the multi-subject computer vision tracking and behavioral classification pipeline for group observation.",
        "Developed automated data visualization pipelines to chart movement trajectories, activity levels, and group interactions.",
        "Structured reproducible analytics outputs for biological and environmental impact studies.",
      ],
      working: [
        "Overhead cameras record animal groups inside controlled research habitats over extended observation windows.",
        "Computer vision models assign persistent IDs, extract pose keypoints, and compute movement trajectories and inter-animal proximity.",
        "Aggregated behavioral metrics feed into visualization dashboards for researchers to evaluate group dynamics.",
      ],
      image: "/projects/anisense.jpg",
    },
    {
      title: "FinFlow AI",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "April 2026",
      active: true,
      type: "Web Application",
      technologies: ["Next.js", "FastAPI", "Google Gemini", "Tailwind CSS"],
      description:
        "A Gen-Z-focused financial super-app featuring a virtual recurring deposit vault and automated wealth-building insights.",
      contribution: [
        "Architected the full-stack application connecting a Next.js + Tailwind CSS frontend with FastAPI backend services.",
        "Built the virtual recurring deposit vault and gamified savings & cashback reward mechanics.",
        "Integrated Google Gemini to deliver personalized spending summaries and automated wealth-building recommendations.",
      ],
      working: [
        "Users create virtual recurring deposit vaults and connect everyday spending or savings milestones.",
        "FastAPI services track deposit streaks, compute cashback rewards, and maintain real-time vault balances.",
        "Google Gemini analyzes saving patterns to surface concise, actionable financial insights inside the dashboard.",
      ],
      image: "/projects/finflow.jpg",
    },
    {
      title: "Legal AI Intelligence Assistant",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "April 2026",
      active: true,
      type: "Web Application",
      technologies: ["React", "Vite", "Vanilla CSS", "LLMs"],
      description:
        "A professional co-pilot dashboard to assist advocates in summarizing documents and retrieving legal precedents.",
      contribution: [
        "Designed and developed the React + Vite legal co-pilot dashboard optimized for fast case-file review.",
        "Implemented LLM-powered document summarization and archived jury/court precedent retrieval flows.",
        "Crafted a focused layout for comparing case briefs alongside cited historical judgments.",
      ],
      working: [
        "Advocates input case briefs, petitions, or legal queries into the assistant workspace.",
        "LLM retrieval and synthesis pipelines search archived court and jury case knowledge to extract relevant precedents.",
        "Structured summaries, key citations, and supporting arguments are presented side-by-side for rapid case prep.",
      ],
      image: "/projects/legal-ai.jpg",
    }
  ] as ProjectEntry[],

  patents: [
    {
      title: "Autonomous Disaster Management System",
      id: "IN.202411097000A",
      status: "Filed Patent",
    },
    {
      title: "Contamination Auto-Alert Smart Water Bottle",
      id: "IN.202411074086A",
      status: "Filed Patent",
    },
    {
      title: "Geo-Fencing Based Transport Vehicle Mgmt. System",
      id: "IN.202411017091A",
      status: "Filed Patent",
    },
  ] as PatentEntry[],

  achievements: [
    {
      title: "Winner, HackForge L&T EduTech Hackathon 2025",
      description:
        "Awarded at L&T EduTech HQ for developing an innovative solution to a real-world circuit design problem.",
      badge: "2025",
    },
    {
      title: "Winner, Smart India Hackathon 2024",
      description:
        "Received a ₹1 Lakh prize for developing an Unmanned Aircraft System for disaster rescue operations.",
      badge: "₹1 Lakh Prize",
    },
    {
      title: "500+ Data Structures & Algorithms Problems",
      description:
        "Solved 500+ DSA problems across LeetCode and GeeksforGeeks.",
      badge: "500+ Solved",
    },
  ] as AchievementEntry[],

  certifications: [
    {
      title: "Gen AI: Unlock Foundational Concepts",
      issuer: "Google Cloud",
      date: "Apr 2026",
    },
    {
      title: "Introduction to Data Analytics for Business",
      issuer: "Coursera",
      date: "Apr 2026",
    },
    {
      title: "Excel Fundamentals for Data Analysis",
      issuer: "Macquarie University",
      date: "Apr 2026",
    },
  ] as CertificationEntry[],

  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "C++", "SQL", "JavaScript"],
    },
    {
      category: "Core Computer Science",
      items: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
    {
      category: "Frameworks & Libraries",
      items: ["React.js", "Node.js", "Django", "TensorFlow", "PyTorch", "OpenCV"],
    },
    {
      category: "MLOps & AI",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Model Deployment",
        "ML Pipelines",
        "Docker",
        "CI/CD",
      ],
    },
    {
      category: "Tools & Technologies",
      items: ["Git", "GitHub", "Linux", "Docker", "Jenkins", "Power BI"],
    },
  ] as SkillGroup[],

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
      link: "/projects",
      icon: <IconBrush className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Experience",
      link: "experience",
      icon: <IconBriefcase2 className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Achievements",
      link: "/achievements",
      desktopOnly: true,
      icon: <IconTrophy className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
    },
    {
      name: "Certifications",
      link: "/certifications",
      desktopOnly: true,
      icon: <IconCertificate className="subpixel-antialiased h-5 w-5 text-zinc-500 hover:text-zinc-950 dark:text-zinc-300 hover:dark:text-zinc-50 hover:animate-wiggle animate-wiggle transition-colors duration-100" />,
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
    { name: "C++", icon: "cpp", themeDependent: false },
    { name: "JavaScript", icon: "javascript", themeDependent: false },
    { name: "TypeScript", icon: "typescript", themeDependent: false },
    { name: "React", icon: "react", themeDependent: false },
    { name: "Next.js", icon: "nextjs", themeDependent: true },
    { name: "Node.js", icon: "nodejs", themeDependent: false },
    { name: "SQL", icon: "sql", themeDependent: false },
    { name: "Docker", icon: "docker", themeDependent: false },
    { name: "Git", icon: "git", themeDependent: false },
    { name: "GitHub", icon: "github", themeDependent: true },
    { name: "Tailwind CSS", icon: "tailwind", themeDependent: false },
    { name: "HTML", icon: "html", themeDependent: false },
    { name: "CSS", icon: "css", themeDependent: false },
    { name: "VS Code", icon: "vscode", themeDependent: false },
    { name: "PowerShell", icon: "powershell", themeDependent: false },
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
