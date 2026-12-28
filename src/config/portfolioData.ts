import type { Portfolio } from "../types/portfolio";
import site from "./siteSettings.json";
import { originalPortraitMask } from "./portraitCutout";
import { editorialProjectCovers } from "./editorialProjectCovers";

const CAREER_START = site.careerStart;
const [startYear, startMonth] = CAREER_START.split("-").map(Number);
const now = new Date();
export const EXPERIENCE_YEARS = `${Math.max(0, Math.floor(
  ((now.getUTCFullYear() - startYear) * 12 + now.getUTCMonth() + 1 - startMonth) / 12,
))}+`;

export const PORTFOLIO_INFO: Portfolio = {
  meta: {
    createdAt: new Date().toISOString(),
    locale: site.locale,
    url: site.url || undefined,
    pdf: site.resumePdf ? `${import.meta.env.BASE_URL}${site.resumePdf}` : undefined,
  },
  personal: {
    name: site.name,
    title: site.title,
    headline: site.headline,
    // avatar can be a string, an object with { url, label }, or an array of those.
    avatar: [
      // use public root path so Vite serves the static asset from /public/profile.jpg
      { url: "./profile.jpg", label: "" },
      { url: "./profile1.jpg", label: "" },
    ],
    summary:
      `Senior Full Stack Developer with ${EXPERIENCE_YEARS} years of experience at Unisys, building enterprise cloud platforms, AI-powered engineering automation, and scalable applications. I work across Python, FastAPI, React, TypeScript, agentic AI workflows, RAG, and AWS/Azure, owning delivery from architecture through production.`,
    // optional hero summary used in the site hero; keeps a concise, senior-level intro tuned to your data
    hero: {
      portraitMask: originalPortraitMask,
      summary:
        `Senior Full Stack Developer with ${EXPERIENCE_YEARS} years of experience building reliable web platforms, Python APIs, agentic AI workflows, and cloud infrastructure.`,
    },
    contact: {
      email: "satyasubudhi089@gmail.com",
      phone: "+91 9937 446 070",
      location: site.location.label,
      website: site.url || undefined,
      socials: [
        {
          label: "LinkedIn",
          url: "https://www.linkedin.com/in/satya-subudhi/",
          icon: "SiLinkedin",
        },
        {
          label: "GitHub",
          url: "https://github.com/satya00089",
          icon: "SiGithub",
        },
        {
          label: "Hugging Face",
          url: "https://huggingface.co/spaces/satya00089/",
          icon: "SiHuggingface",
        },
        {
          label: "Kaggle",
          url: "https://www.kaggle.com/satya00089",
          icon: "SiKaggle",
          size: 32,
        },
      ],
    },
  },
  highlights: [
    "Senior Full Stack Developer at Unisys (Jul 2024 – Present)",
    `${EXPERIENCE_YEARS} years delivering enterprise software, cloud platforms, and AI automation`,
    "LangGraph, LangChain, RAG, MCP, and multi-agent workflows",
    "Experienced with AWS, Azure, Terraform, and CI/CD pipelines",
  ],
  skills: [
    {
      title: "Frontend",
      skills: [
        { name: "Redux", category: "frontend" },
        { name: "Module Federation", category: "frontend" },
        {
          name: "React",
          icon: "SiReact",
          category: "frontend",
          note: "Used in production since 2020",
        },
        {
          name: "TypeScript",
          icon: "SiTypescript",
          category: "frontend",
          note: "Used in production since 2021",
        },
        {
          name: "JavaScript",
          icon: "SiJavascript",
          category: "frontend",
          note: "Used in production since 2016",
        },
        {
          name: "HTML5",
          icon: "SiHtml5",
          category: "frontend",
        },
        {
          name: "CSS3",
          icon: "SiCss3",
          category: "frontend",
        },
        {
          name: "Tailwind CSS",
          icon: "SiTailwindcss",
          category: "frontend",
          note: "Used in production since 2022",
        },
        {
          name: "Material-UI",
          icon: "SiMaterialui",
          category: "frontend",
          note: "Used in production since 2022",
        },
      ],
    },
    {
      title: "Backend",
      skills: [
        {
          name: "Python",
          icon: "SiPython",
          category: "backend",
          note: "Used in production since 2020",
        },
        {
          name: "FastAPI",
          icon: "SiFastapi",
          category: "backend",
          note: "Used in production since 2021",
        },
        {
          name: "Node.js",
          icon: "SiNodedotjs",
          category: "backend",
          note: "Used in production since 2021",
        },
        {
          name: "Express.js",
          icon: "SiExpress",
          category: "backend",
          note: "Used in production since 2021",
        },
        {
          name: "Java (Vert.x)",
          icon: "SiJava",
          category: "backend",
          note: "Used in production from 2018-2021",
        },
      ],
    },
    {
      title: "AI & ML",
      skills: [
        { name: "Agentic AI", category: "data" },
        { name: "LangGraph", category: "data" },
        { name: "LangChain", category: "data" },
        { name: "LLM Orchestration", category: "data" },
        { name: "MCP", category: "data" },
        {
          name: "NumPy",
          icon: "SiNumpy",
          category: "data",
          note: "Used in production since 2021",
        },
        {
          name: "Pandas",
          icon: "SiPandas",
          category: "data",
          note: "Used in production since 2021",
        },
        {
          name: "Scikit-learn",
          icon: "SiScikitlearn",
          category: "data",
          note: "Used in production since 2021",
        },
        {
          name: "TensorFlow",
          icon: "SiTensorflow",
          category: "data",
          note: "Used in production since 2022",
        },
        {
          name: "PyTorch",
          icon: "SiPytorch",
          category: "data",
          note: "Used in production since 2022",
        },
        {
          name: "RAG",
          category: "data",
          note: "Knowledge retrieval and enterprise AI workflows",
        },
      ],
    },
    {
      title: "Infrastructure & DevOps",
      skills: [
        {
          name: "Terraform",
          icon: "SiTerraform",
          category: "devops",
          note: "Used in production since 2021",
        },
        {
          name: "Bicep",
          category: "devops",
          note: "Used in production since 2022",
        },
        {
          name: "AWS",
          icon: "SiAmazonaws",
          category: "devops",
          note: "Used in production since 2021",
        },
        {
          name: "Azure",
          icon: "SiMicrosoftazure",
          category: "devops",
          note: "Used in production since 2021",
        },
        {
          name: "Docker",
          icon: "SiDocker",
          category: "devops",
          note: "Used in production since 2021",
        },
        {
          name: "GitHub Actions",
          icon: "SiGithubactions",
          category: "devops",
          note: "Used in production since 2022",
        },
      ],
    },
    {
      title: "Databases",
      skills: [
        {
          name: "PostgreSQL",
          icon: "SiPostgresql",
          category: "database",
          note: "Used in production since 2020",
        },
        {
          name: "MySQL",
          icon: "SiMysql",
          category: "database",
          note: "Used in production since 2020",
        },
        {
          name: "MongoDB",
          icon: "SiMongodb",
          category: "database",
          note: "Used in production since 2021",
        },
        {
          name: "Couchbase",
          icon: "SiCouchbase",
          category: "database",
          note: "Used in production from 2019-2021",
        },
      ],
    },
    {
      title: "Other Tools",
      skills: [
        {
          name: "Git",
          icon: "SiGit",
          category: "tooling",
          note: "Used in production since 2016",
        },
        {
          name: "GitHub",
          icon: "SiGithub",
          category: "tooling",
          note: "Used in production since 2016",
        },
        {
          name: "Jira",
          icon: "SiJira",
          category: "tooling",
          note: "Used in production since 2018",
        },
        {
          name: "Confluence",
          icon: "SiConfluence",
          category: "tooling",
          note: "Used in production since 2018",
        },
        {
          name: "VS Code",
          icon: "SiVisualstudiocode",
          category: "tooling",
          note: "Used in production since 2016",
        },
      ],
    },
  ],
  experience: [
    {
      id: "unisys-senior",
      title: "Senior Full Stack Developer",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: "2024-07", present: true },
      summary:
        "Engineering AI-powered workflow automation and scalable full-stack systems, including the AppCare AI program.",
      bullets: [
        "Architect multi-agent workflows for Jira and ServiceNow using LangGraph, LangChain, Python and FastAPI.",
        "Build asynchronous orchestration services, REST APIs, and automated engineering workflows.",
        "Deliver React and TypeScript interfaces for ticket analysis, recommendations, and developer productivity.",
        "Integrate state management, tool calling, and knowledge retrieval into LLM-powered systems.",
      ],
      tech: ["Python", "FastAPI", "React", "TypeScript", "LangGraph", "LangChain", "RAG", "AWS", "Azure"],
    },
    {
      id: "unisys-fullstack",
      title: "Full Stack Developer",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: "2021-07", end: "2024-07" },
      summary:
        "Delivered cloud management and infrastructure automation capabilities across the CMP and Core Atomic initiatives.",
      bullets: [
        "Built React and TypeScript micro frontends for cloud migration, provisioning, orchestration and deployment management.",
        "Designed reusable UI components and integrated Python/FastAPI backend services.",
        "Standardized Terraform modules across Azure and AWS for infrastructure consistency.",
        "Automated deployment workflows and strengthened platform reliability.",
      ],
      tech: ["React", "TypeScript", "Python", "FastAPI", "Module Federation", "Terraform", "Azure", "AWS"],
    },
    {
      id: "unisys-associate",
      title: "Associate Full Stack Developer",
      company: "Unisys",
      location: "Bengaluru, India",
      date: { start: CAREER_START, end: "2021-07" },
      summary:
        "Developed multi-tenant analytics and risk assessment capabilities for the Linesite platform.",
      bullets: [
        "Built React-based analytics and reporting interfaces for risk assessment workflows.",
        "Constructed backend APIs and frontend modules for analytics and monitoring.",
        "Collaborated with backend, frontend and analytics teams to deliver reliable enterprise software.",
      ],
      tech: ["React", "REST APIs", "Analytics", "Data Visualization"],
    },
  ],
  projectDisplay: {
    featuredCount: 3,
    heading: "Selected works",
    intro: "A few product builds where complex ideas became useful",
  },
  projects: [
    {
      id: "diagramwise",
      cover: editorialProjectCovers["diagramwise"],
      title: "Diagramwise",
      short: "A browser workspace for designing and sharing system architecture.",
      description:
        "Diagramwise is a browser-based system design workspace for practicing architecture interviews and communicating real systems. Build interactive architecture diagrams, document design decisions, get structured feedback, and share designs with collaborators. Supports ER diagrams, Mermaid and SQL imports, and image exports.",
      tags: ["System Design", "React", "TypeScript", "React Flow"],
      image: `${import.meta.env.BASE_URL}diagramwise.gif`,
      artwork: `${import.meta.env.BASE_URL}artwork/diagramwise-watercolor.webp`,
      imageAlt: "Diagramwise workspace preview with an architecture diagram",
      imageFit: "contain",
      href: "https://diagramwise.com",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/satya00089/diagramwise",
          icon: "SiGithub",
        },
      ],
    },
    {
      id: "landing-zone-orchestrator",
      cover: editorialProjectCovers["landing-zone-orchestrator"],
      title: "Orchestrator",
      short: "A guided way to configure cloud foundations and generate Terraform.",
      description:
        "A production-ready platform that transforms cloud infrastructure provisioning from manual IaC coding to an intuitive, form-driven workflow. Built with React, FastAPI, and MongoDB to generate validated Terraform templates for AWS, Azure, and GCP. Features include schema-driven form builder for VPC, Subnets, IAM, and networking resources, real-time Terraform code generation and validation, JWT-based authentication, MongoDB storage for projects and templates, and multi-cloud support.",
      tags: [
        "Terraform",
        "IaC",
        "React",
        "FastAPI",
        "MongoDB",
        "AWS",
        "Azure",
        "Full Stack",
      ],
      image:
        "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGtuYjY1emtsZmNjMXp1czdrdXR5bXE5ZDJheHVvZjY1azZxYnJieiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/qzImRjQVb2OUI84mTt/giphy.gif",
      imageAlt: "Landing Zone Orchestrator setup workflow preview",
      artwork: `${import.meta.env.BASE_URL}artwork/landing-zone-watercolor.webp`,
      href: "https://orchestrator.next-zen.dev",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/satya00089/landing-zone-orchestrator-ui",
          icon: "SiGithub",
        },
      ],
      isUnderDevelopment: true,
    },
    {
      id: "learn-algo",
      cover: editorialProjectCovers["learn-algo"],
      title: "Learn Algo",
      short: "Step through algorithms visually, one decision at a time.",
      description:
        "Interactive visualizations that transform abstract concepts into intuitive understanding. Watch sorting, searching, and ML algorithms execute step-by-step.",
      tags: ["Algorithms", "DSA", "ML", "AI", "Visualization", "Next.js"],
      image:
        "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXpqYWFhbnBraWt3ZXhvajZsdjg5andyMGZzY2VibGg3bXE0MWxwayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2PuPWxuLV1FGyh03Ja/giphy.gif",
      imageAlt: "Learn Algo visualizing an algorithm step by step",
      artwork: `${import.meta.env.BASE_URL}artwork/learn-algo-watercolor.webp`,
      href: "https://www.learn-algo.com",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/satya00089/learn-algo",
          icon: "SiGithub",
        },
      ],
      isUnderDevelopment: false,
    },
  ],
  clientWork: {
    heading: "Client work",
    intro: "The neighbourhood shop",
    projects: [
      {
        id: "vasantha-vijaya-dairy",
      cover: editorialProjectCovers["vasantha-vijaya-dairy"],
        title: "Vasantha Vijaya Dairy",
        short: "A welcoming online home for a neighbourhood shop.",
        description: "A bilingual website for Vasantha Vijaya Dairy, introducing its pickle-packing service, dairy products, groceries and pooja essentials, with easy ways for customers to call, get directions or ask on WhatsApp.",
        image: `${import.meta.env.BASE_URL}client-work/vasantha-vijaya.webp`,
        artwork: `${import.meta.env.BASE_URL}client-work/vasantha-vijaya-artwork.webp`,
        imageAlt: "The Vasantha Vijaya Dairy website, showing its homepage and storefront",
        imageFit: "contain",
        href: "https://vasantha-vijaya-dairy-ui.vercel.app/en/",
        tags: ["Client work", "Website", "English & Telugu"],
      },
    ],
  },
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      school: "Biju Patnaik University of Technology",
      date: "2013-2017",
    },
    {
      degree: "Higher Secondary",
      school: "Bellaguntha Science College",
      date: "2011-2013",
    },
    {
      degree: "High School",
      school: "G.T High School Bellaguntha",
      date: "2011",
    },
  ],
  certifications: [
    { name: "Claude Certified Architect Foundations", issuer: "Anthropic" },
    {
      name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
      issuer: "Microsoft",
      date: "2022",
      url: "https://www.credly.com/badges/56ba404b-b2ec-49d7-b869-d41c8c88d7b5",
    },
    {
      name: "Terraform Associate",
      issuer: "HashiCorp",
      date: "2023",
    },
  ],
  extras: {
    languages: [{ name: "English", level: "Native" }],
    interests: ["astronomy", "music"],
  },
};
