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
  isPrivate?: boolean;
  dates: string;
  active: boolean;
  type: string;
  highlight?: string;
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
      title: "Jatayu – Autonomous Rescue Drone",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845/Automated-Multidrone-Rescue-Operation",
      dates: "Dec 2024",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "SIH Winner 2024",
      featured: true,
      technologies: [
        "Python",
        "Edge Computing",
        "Computer Vision",
        "Machine Learning",
        "Raspberry Pi",
        "Firebase",
      ],
      description:
        "AI-powered disaster management system combining edge computing and onboard computer vision to detect victims in real time during emergencies. Awarded ₹1 Lakh by the Government of India at Smart India Hackathon 2024 for improving rescue speed and minimizing casualties.",
      contribution: [
        "Designed and implemented the real-time edge computer vision pipeline for human and victim detection across rugged disaster zones.",
        "Optimized lightweight ML inference models to run reliably on constrained Raspberry Pi drone hardware without cloud latency.",
        "Co-architected the Smart India Hackathon 2024 winning system and led its live field demonstration.",
      ],
      working: [
        "Onboard optical and thermal camera feeds capture continuous aerial video during autonomous search sweeps.",
        "Edge-deployed ML models inspect incoming frames locally on the drone to detect victims and terrain hazards in real time.",
        "Detected victim locations, bounding boxes, and GPS telemetry stream via Firebase to rescue teams for rapid dispatch.",
      ],
      image: "/projects/jatayu.jpg",
    },
    {
      title: "AI-Based Textile Defect Detection System",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "2024",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "Industrial AI",
      technologies: ["Python", "TensorFlow", "PyTorch", "Computer Vision", "Deep Learning"],
      description:
        "Automated visual inspection system that detects weave tears, snags, and structural fabric defects in manufacturing lines using deep learning models and real-time camera feeds.",
      contribution: [
        "Trained and evaluated deep learning models in TensorFlow and PyTorch to detect and localize weave tears, holes, and surface flaws.",
        "Integrated high-resolution industrial camera feeds with a real-time quality inspection workflow.",
        "Translated manual visual quality checks into an automated defect alerting and sorting pipeline.",
      ],
      working: [
        "Overhead industrial cameras continuously capture fabric surface imagery along factory inspection lines.",
        "Vision models analyze weave patterns frame by frame to isolate structural anomalies and surface defects.",
        "Flagged defects trigger operator alerts and automated sorting signals to maintain production quality.",
      ],
      image: "/projects/textile-defect.jpg",
    },
    {
      title: "AniSense – Animal Behaviour Analysis",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "Behaviour Analytics",
      technologies: ["Python", "Machine Learning", "Computer Vision", "Data Analysis", "Data Visualization"],
      description:
        "ML-driven behavioural analytics system that monitors animal movement trajectories and classifies activity levels from positional coordinates and timestamped logs across controlled multi-subject trials.",
      contribution: [
        "Processed raw positional coordinate streams and timestamped movement logs across 10 research subjects.",
        "Engineered classification rules and activity scoring for Active, Highly Active, Lazy, and Slow behavioural states.",
        "Built automated visualization and reporting pipelines to track longitudinal activity trends for biological studies.",
      ],
      working: [
        "Positional coordinates and observation timestamps are ingested from controlled multi-subject habitat recordings.",
        "Movement velocity, displacement, and idle intervals are analyzed to classify each subject into behavioural activity tiers.",
        "Interactive charts and summary reports surface activity distributions and behavioural shifts for researchers.",
      ],
      image: "/projects/anisense.jpg",
    },
    {
      title: "JAI – AI Wealth Management Platform",
      href: "#",
      isPrivate: true,
      dates: "2026",
      active: true,
      type: "Fintech & Production",
      highlight: "Production Ecosystem",
      featured: true,
      technologies: ["Python", "FastAPI", "PostgreSQL", "Qdrant", "REST APIs", "Webhooks", "AWS S3", "Jenkins"],
      description:
        "Production AI wealth management platform unifying mutual funds, bonds, and recurring deposits through investor profiling, goal-based asset allocation, and event-driven purchase and webhook lifecycles.",
      contribution: [
        "Engineered AI-backed wealth management workflows covering financial profiling, goal creation, and asset allocation across mutual funds, bonds, and recurring deposits.",
        "Consolidated recurring deposit lifecycle webhooks into five frontend-facing event groups spanning mandate setup, creation, installments, failures, revocations, withdrawals, refunds, and maturity.",
        "Defined bond purchase journeys, coordinated production bond catalog updates via AWS S3, aligned backend webhook contracts, and supported Jenkins production deployments and live purchase testing.",
      ],
      working: [
        "Investors complete a financial questionnaire to establish their risk profile and create targeted wealth goals.",
        "AI recommendation and allocation engines curate personalized baskets across mutual funds, bonds, and recurring deposits.",
        "Event-driven backend APIs and synchronized webhook pipelines manage mandates, installment schedules, bond orders, and lifecycle status updates.",
      ],
    },
    {
      title: "JAI Finalytics – Financial Data Processing Pipeline",
      href: "#",
      isPrivate: true,
      dates: "2026",
      active: true,
      type: "Fintech & Production",
      highlight: "Production MLOps",
      technologies: ["Python", "AWS S3", "AWS SQS", "AWS Lambda", "PostgreSQL", "Qdrant", "AWS CloudWatch"],
      description:
        "Event-driven AWS financial data processing pipeline that ingests, orchestrates, and transforms transaction streams across specialized Lambda workers for downstream AI financial intelligence.",
      contribution: [
        "Maintained and monitored production financial ingestion pipelines spanning supplier webhooks, S3 storage, and SQS event queues.",
        "Diagnosed CloudWatch logs to resolve out-of-memory (OOM) errors, Lambda timeouts, and execution bottlenecks.",
        "Improved pipeline reliability and monitored downstream persistence across PostgreSQL and Qdrant vector collections.",
      ],
      working: [
        "Supplier webhooks land raw financial files in Amazon S3 and dispatch processing events into AWS SQS.",
        "An orchestrator triggers specialized AWS Lambda pipelines for credit, debit, budgeting, and transaction enrichment.",
        "Structured outputs persist in PostgreSQL and Qdrant to power downstream AI wealth intelligence.",
      ],
    },
    {
      title: "FinFlow AI (Finverse)",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845/Finverse-cashack",
      dates: "April 2026",
      active: true,
      type: "Fintech & Production",
      highlight: "Generative AI Fintech",
      technologies: ["Next.js", "TypeScript", "FastAPI", "Google Gemini", "Tailwind CSS"],
      description:
        "Gen-Z personal finance and wealth-building web application combining virtual recurring deposit vaults, cashback rewards, and Gemini-powered financial insights.",
      contribution: [
        "Architected the full-stack TypeScript Next.js and Tailwind CSS frontend connected to FastAPI backend services.",
        "Built virtual recurring deposit vaults alongside savings streaks and cashback reward workflows.",
        "Integrated Google Gemini to generate personalized spending summaries and actionable wealth-building recommendations.",
      ],
      working: [
        "Users configure personal savings milestones and virtual recurring deposit vaults inside the web dashboard.",
        "FastAPI services track deposit streaks, compute cashback incentives, and maintain real-time vault balances.",
        "Google Gemini evaluates transaction patterns to surface concise, tailored financial guidance.",
      ],
      image: "/projects/finflow.jpg",
    },
    {
      title: "IntelliPatent – AI Patent Intelligence Assistant",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845/INTELLIPATENT-AI",
      dates: "",
      active: true,
      type: "Generative & Agentic AI",
      highlight: "LegalTech & IP",
      technologies: ["Python", "Gemini API", "Google AI Studio", "Generative AI"],
      description:
        "AI-powered patent intelligence assistant built to streamline prior-art research, technical invention comparison, and rapid summarization of complex patent filings.",
      contribution: [
        "Integrated Google's Gemini API and AI Studio workflows for structured patent document analysis.",
        "Built patent summarization, claim comparison, and AI-assisted prior-art research pipelines.",
        "Applied domain experience from patent invalidation studies to tailor output clarity for IP research.",
      ],
      working: [
        "Users upload patent specifications or enter technical invention disclosures.",
        "Gemini-powered extraction workflows parse claims, technical architecture, and novelty boundaries.",
        "The assistant outputs concise technical summaries, side-by-side patent comparisons, and prior-art insights.",
      ],
    },
    {
      title: "AI-Powered Insurance Recommendation Chatbot",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Generative & Agentic AI",
      highlight: "RAG & Vector Search",
      technologies: ["Python", "FastAPI", "Qdrant", "RAG", "Vector Search", "LLMs"],
      description:
        "Conversational insurance assistant powered by retrieval-augmented generation and Qdrant vector search to deliver grounded, structured policy recommendations.",
      contribution: [
        "Architected LLM conversational orchestration and FastAPI backend endpoints for policy Q&A.",
        "Integrated Qdrant vector collections for high-relevance retrieval across insurance plan documents.",
        "Designed structured response schemas returning plan name, insurer, sum insured, and waiting-period details.",
      ],
      working: [
        "Users submit natural-language coverage questions or policy requirements through the chat interface.",
        "The FastAPI service embeds the query and retrieves matching policy clauses from Qdrant vector collections.",
        "The LLM synthesizes retrieved context into clear, structured plan comparisons and recommendations.",
      ],
    },
    {
      title: "Multi-Agent Revenue Reporting Dashboard",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Generative & Agentic AI",
      highlight: "Agentic BI",
      technologies: ["Python", "LLMs", "Multi-Agent Architecture", "Data Analytics", "Lovable"],
      description:
        "Agentic business intelligence dashboard coordinating specialized finance, sales, and forecasting AI agents to synthesize revenue performance and forward projections.",
      contribution: [
        "Designed the multi-agent orchestration workflow separating finance, sales, and forecasting responsibilities.",
        "Implemented specialized agent prompts and analytical aggregation pipelines for business metrics.",
        "Built and integrated the interactive reporting dashboard interface using Lovable.",
      ],
      working: [
        "Financial and operational datasets are routed into the multi-agent reporting pipeline.",
        "Dedicated finance, sales, and forecasting agents analyze trends, anomalies, and revenue drivers in parallel.",
        "Consolidated insights, KPIs, and forecasts render inside a unified executive dashboard.",
      ],
    },
    {
      title: "Legal AI Intelligence Assistant",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "April 2026",
      active: true,
      type: "Generative & Agentic AI",
      highlight: "Legal Co-Pilot",
      technologies: ["React", "Vite", "CSS", "LLMs"],
      description:
        "Professional legal co-pilot dashboard assisting advocates with rapid case-brief summarization and historical court precedent retrieval.",
      contribution: [
        "Designed and developed the React and Vite co-pilot interface tailored for dense legal document review.",
        "Implemented LLM-driven document summarization and archived jury and court precedent lookup workflows.",
        "Crafted a focused split layout for comparing case briefs alongside cited historical judgments.",
      ],
      working: [
        "Advocates upload case briefs, petitions, or legal queries into the co-pilot workspace.",
        "LLM retrieval pipelines scan archived court records and case knowledge to surface relevant precedents.",
        "Structured summaries, key citations, and supporting arguments appear side-by-side for fast case preparation.",
      ],
      image: "/projects/legal-ai.jpg",
    },
    {
      title: "Edge AI Deployment & Optimization",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "NVIDIA Jetson",
      technologies: ["NVIDIA Jetson AGX Xavier", "TensorRT", "DeepStream", "CUDA 11.4", "Python", "Ubuntu 20.04"],
      description:
        "High-throughput computer vision inference pipelines engineered and benchmarked on NVIDIA Jetson AGX Xavier using TensorRT acceleration and DeepStream SDK.",
      contribution: [
        "Configured and deployed computer vision workloads on NVIDIA Jetson AGX Xavier (32 GB RAM, NVMe storage) running Ubuntu 20.04.",
        "Converted and optimized neural network models with TensorRT and CUDA 11.4 for low-latency edge execution.",
        "Built real-time multi-stream video analytics pipelines using NVIDIA DeepStream.",
      ],
      working: [
        "Trained vision models are exported and calibrated into TensorRT engines targeting Jetson GPU architecture.",
        "DeepStream ingests live video streams, handles hardware-accelerated decoding, and batches frames for inference.",
        "Optimized edge pipelines output real-time detections and telemetry with minimal thermal and memory overhead.",
      ],
    },
    {
      title: "YOLO-Based Custom Object Detection",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845/detection",
      dates: "",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "GPU Accelerated",
      technologies: ["Python", "YOLO", "PyTorch", "CUDA", "NVIDIA RTX 4060"],
      description:
        "Custom-trained YOLO object detection models targeting specialized visual classes—including Keyhole, Lock, Unlock, and color-based detection—accelerated on CUDA GPUs.",
      contribution: [
        "Curated and annotated custom image datasets for specialized mechanical and state classes (Keyhole, Lock, Unlock).",
        "Trained and fine-tuned YOLO detection models in PyTorch with CUDA acceleration on an NVIDIA RTX 4060.",
        "Extended inference pipelines to multi-class object tracking and color-conditioned detection experiments.",
      ],
      working: [
        "Labeled datasets define bounding boxes and custom class taxonomies for target visual states.",
        "YOLO models train on GPU-accelerated PyTorch pipelines to learn robust spatial and color features.",
        "Real-time inference processes images and video streams to emit labeled bounding boxes and confidence scores.",
      ],
    },
    {
      title: "Human Posture & Activity Recognition",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Computer Vision & Edge AI",
      highlight: "Pose Estimation",
      technologies: ["Python", "Computer Vision", "Deep Learning", "Pose Estimation"],
      description:
        "Computer vision system that extracts body keypoints and classifies human posture and physical activities from continuous image and video streams.",
      contribution: [
        "Implemented pose estimation and skeletal keypoint extraction pipelines for human activity tracking.",
        "Built spatial and temporal feature extraction logic to distinguish between postures and motion states.",
        "Created an end-to-end inference workflow for real-time posture classification on visual feeds.",
      ],
      working: [
        "Camera feeds or video clips containing human subjects are ingested frame by frame.",
        "Pose estimation models detect anatomical keypoints and compute joint angles and movement vectors.",
        "Classification layers map extracted posture features into recognized physical activity labels.",
      ],
    },
    {
      title: "HRmission – Automated Candidate Sourcing",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845",
      dates: "",
      active: true,
      type: "Full Stack & Automation",
      highlight: "Browser Automation",
      technologies: ["Python", "FastAPI", "React", "Vite", "Playwright", "PyInstaller"],
      description:
        "End-to-end candidate and job sourcing automation platform scraping and filtering openings across 55 company career portals with a packaged desktop-ready dashboard.",
      contribution: [
        "Built headless browser automation workflows in Playwright spanning 55 company career portals.",
        "Implemented targeted regional filtering for Mohali, Mumbai, and Navi Mumbai job opportunities.",
        "Connected a FastAPI backend with a React + Vite dashboard and packaged standalone builds via PyInstaller.",
      ],
      working: [
        "Recruiters configure target company portals and regional location filters inside the application.",
        "Playwright workers navigate career pages, extract open roles, and normalize job metadata.",
        "FastAPI deduplicates and filters listings for instant review inside the React dashboard.",
      ],
    },
    {
      title: "Hospital Management System",
      href: "#",
      githubUrl: "https://github.com/Ashivam3845/Hospital_managment-_system",
      dates: "",
      active: true,
      type: "Full Stack & Automation",
      highlight: "Software Engineering",
      technologies: ["TypeScript", "Web Development"],
      description:
        "Centralized hospital administration web platform built to digitize patient records, staff coordination, and day-to-day clinical management workflows.",
      contribution: [
        "Developed core frontend and application modules in TypeScript for hospital administration workflows.",
        "Structured clean views for organizing patient, appointment, and operational records.",
        "Streamlined administrative tasks into a unified, accessible web interface.",
      ],
      working: [
        "Hospital staff authenticate and access role-oriented administrative dashboards.",
        "Structured forms and views manage patient intake, scheduling, and operational records.",
        "Centralized data views replace fragmented manual tracking across hospital departments.",
      ],
    },
    {
      title: "Personal Developer Portfolio – ashivam.in",
      href: "https://www.ashivam.in",
      githubUrl: "https://github.com/Ashivam3845/Portfolio",
      dates: "2026",
      active: true,
      type: "Full Stack & Automation",
      highlight: "Live at ashivam.in",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Vercel"],
      description:
        "Interactive developer portfolio showcasing AI/ML engineering systems, production case studies, experience, patents, and technical writing with live GitHub, Spotify, and WakaTime telemetry.",
      contribution: [
        "Built and customized the Next.js App Router portfolio with Tailwind CSS, Motion transitions, and a Cmd+K command palette.",
        "Configured production deployments on Vercel and connected the custom domain at www.ashivam.in.",
        "Structured dedicated routes for projects, achievements, patents, certifications, and MDX blog posts.",
      ],
      working: [
        "Visitors land on ashivam.in with instant dark/light theme support and live developer activity widgets.",
        "Interactive master-detail showcases present project architectures, contributions, and repository links.",
        "Automated Vercel builds deploy updates directly from the GitHub repository.",
      ],
    },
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
