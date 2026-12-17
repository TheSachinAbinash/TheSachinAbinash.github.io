/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — Single Source of Truth
 * ============================================================================
 * Populated from Sachin Abinash's resume.
 *
 * Tips:
 * - Add direct GitHub repository or live demo URLs inside each project's
 *   `links` object whenever you're ready to link specific repos.
 * - No build step required: save this file, refresh index.html, and push!
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    title: "Sachin Abinash — Software Engineer (AI & Full-Stack)",
    description:
      "Portfolio of Sachin Abinash, a Software Engineer specializing in AI & Full-Stack systems — local LLM/VLM inference, INT8 edge ML, production web & mobile platforms, and self-hosted infrastructure.",
    monogram: "SA",
  },

  profile: {
    name: "Sachin Abinash",
    role: "Software Engineer — AI & Full-Stack",
    headlineLines: ["AI &", "Full-Stack"],
    availability: "B.Tech AI & Data Science (May 2027) · Open to Roles",
    location: "Chennai, India",
    summary:
      "Software engineer building end-to-end full-stack applications and practical local AI systems—from INT8 edge models and offline citation pipelines to production web and mobile platforms.",
    email: "thesachinabinash@gmail.com",
    resumeUrl: "assets/Sachin_Abinash_Resume.pdf",
    resumeLabel: "Resume",
    links: [
      { label: "GitHub", url: "https://github.com/TheSachinAbinash" },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/sachin-abinash-7150582b7/",
      },
    ],
  },

  projects: [
    {
      id: "refocus",
      index: "01",
      title: "re:Focus",
      subtitle: "Person and Speech Sensing System (Patent Granted)",
      categories: ["AI / ML", "Full-Stack"],
      year: "Patent Granted",
      summary:
        "Edge-to-app sensing system pairing INT8-quantized person and speech detection models with a FastAPI backend, clinician/caregiver dashboards, and an English/Tamil patient Android app.",
      impact: "75.3% person · 93.2% speech accuracy",
      stack: ["Python", "FastAPI", "React", "React Native", "PyTorch", "INT8 Quantization"],
      links: {
        // Optional: paste the specific repository or demo URL below
        github: "",
        demo: "",
      },
      caseStudy: {
        problem:
          "Assistive sensing for patient care requires reliable person and speech detection on constrained edge hardware, paired with accessible bilingual interfaces for patients, clinicians, and caregivers.",
        architecture: [
          "Trained INT8-quantized person and speech detection models achieving 75.3% and 93.2% accuracy on held-out test sets.",
          "Built the FastAPI backend and device API connecting the hardware telemetry stream to web and mobile clients.",
          "Developed clinician and caregiver web dashboards in React alongside an English/Tamil patient Android application in React Native.",
          "Partnered closely with a hardware teammate to integrate the software stack with the now-working Arduino-compatible sensing device.",
        ],
        metrics: [
          { value: "93.2%", label: "Speech detection accuracy (held-out)" },
          { value: "75.3%", label: "Person detection accuracy (held-out)" },
          { value: "Patent", label: "Granted for sensing system" },
        ],
        lessons:
          "Shipping a working hardware-to-cloud system takes tight co-design across quantized ML, low-overhead device APIs, and localized user interfaces.",
      },
    },
    {
      id: "ncert-learning-companion",
      index: "02",
      title: "NCERT Learning Companion",
      subtitle: "Offline Citation & Local VLM Study Pipeline",
      categories: ["AI / ML"],
      year: "In Progress",
      summary:
        "Resumable PDF, image, and PPTX ingestion pipeline with checkpoints, interruption recovery, human review with revision history, and exact-citation offline lookup.",
      impact: "Offline exact citations · Qwen & Gemma VLMs",
      stack: ["Python", "SQLite", "Qwen", "Gemma", "OCR", "RAG"],
      links: {
        github: "",
        demo: "",
      },
      caseStudy: {
        problem:
          "Educational study materials span messy PDFs, scanned images, and slide decks—making reliable transcription, long-running ingestion recovery, and verifiable source citations hard to maintain offline.",
        architecture: [
          "Designed a resumable ingestion pipeline for PDF, image, and PPTX documents featuring checkpoints and automatic interruption recovery.",
          "Built a human-in-the-loop review workflow with full revision history in SQLite to keep extracted study data accurate.",
          "Implemented offline source lookup returning exact citations grounded directly in ingested curriculum content.",
          "Benchmarked local Qwen and Gemma vision-language models for document transcription quality and speed.",
        ],
        metrics: [
          { value: "3 Formats", label: "PDF, image & PPTX resumable ingestion" },
          { value: "Offline", label: "Source lookup with exact citations" },
          { value: "2 VLMs", label: "Local Qwen & Gemma benchmarked" },
        ],
        lessons:
          "Checkpointed ingestion and human review with revision history turn noisy document OCR into a trustworthy, repeatable knowledge base.",
      },
    },
    {
      id: "ai-homelab",
      index: "03",
      title: "Self-Hosted AI Homelab",
      subtitle: "Proxmox GPU Cluster, Local LLMs & FastAPI Apps",
      categories: ["AI / ML", "Full-Stack"],
      year: "Ongoing",
      summary:
        "Proxmox container and VM environment running GPU-accelerated media/photo ML, local LLMs (Ollama, Open WebUI), Tailscale remote access, and custom FastAPI web apps.",
      impact: "GPU ML · Local LLM · Custom FastAPI apps",
      stack: ["Proxmox VE", "Docker", "Ollama", "FastAPI", "Open WebUI", "Tailscale"],
      links: {
        github: "",
        demo: "",
      },
      caseStudy: {
        problem:
          "Experimenting with GPU workloads, private local LLMs, and always-on personal software benefits from isolated, reproducible infrastructure accessible securely from anywhere.",
        architecture: [
          "Provisioned and maintain Proxmox VE containers and VMs hosting GPU-accelerated media and photo machine learning services.",
          "Deployed a private local LLM stack powered by Ollama and Open WebUI, securely exposed over a Tailscale mesh network.",
          "Built custom FastAPI applications running on the cluster, including an Ollama-powered finance tracker and a real-time message board with full-text search and live updates.",
        ],
        metrics: [
          { value: "Proxmox", label: "Isolated containers & VMs with GPU ML" },
          { value: "Private AI", label: "Local Ollama & Open WebUI over Tailscale" },
          { value: "2+ Apps", label: "AI finance tracker & FTS message board" },
        ],
        lessons:
          "Running your own production-like Linux, Docker, and GPU infrastructure builds real operational intuition you can't get from toy deployments.",
      },
    },
  ],

  experience: [
    {
      company: "GH Induction Pvt. Ltd",
      role: "Project Lead, Software Engineering Intern",
      period: "March 2026 — Present",
      location: "",
      highlights: [
        "Lead a paid client service request management platform (NestJS REST API, MySQL, React web portal, Android and iOS technician apps), now being taken into production.",
        "Deliver field-service workflows: GPS check-in and geofencing, offline job journals, customer e-signature, push notifications, and PDF job reports.",
        "Built an advisory AI summary spanning five technical document categories per ticket.",
        "Set up shared TypeScript API contracts, GitHub Actions checks (tests, builds, Playwright), and a Dokploy staging environment.",
      ],
    },
  ],

  education: [
    {
      institution: "Sri Sairam Engineering College, Chennai",
      credential: "B.Tech in Artificial Intelligence & Data Science",
      period: "Expected May 2027",
      details:
        "CGPA: 8.67 / 10.0. Leadership: Leo District Secretary (current); Club President, Leo Club of Sri Sairam Engineering College (2025–2026), District 3241C.",
    },
  ],

  skills: [
    {
      group: "AI / ML & Local Inference",
      items: [
        "Local LLM Inference (Ollama)",
        "RAG & Offline Citation Lookup",
        "Vision-Language Models (Qwen, Gemma)",
        "PyTorch & INT8 Quantization",
        "OCR & Document Ingestion",
        "Advisory AI Workflows",
      ],
    },
    {
      group: "Full-Stack & Mobile",
      items: [
        "Python, SQL & Go",
        "TypeScript, NestJS & FastAPI",
        "React & Vite",
        "React Native (Android & iOS)",
        "SwiftUI",
        "MySQL & SQLite",
      ],
    },
    {
      group: "Infrastructure & Delivery",
      items: [
        "Linux, Docker & Proxmox VE",
        "Tailscale & Open WebUI",
        "Azure & Dokploy Staging",
        "GitHub Actions & Playwright CI",
        "Shared TypeScript API Contracts",
        "Git",
      ],
    },
  ],

  about: {
    narrative: [
      "I'm an AI & Data Science undergraduate and full-stack software engineer focused on building software that works reliably under real-world constraints—whether that's INT8 models on edge hardware, offline field-service apps heading into production, or local vision-language pipelines.",
      "I enjoy owning the whole stack: designing shared API contracts, writing clean web and mobile interfaces, running my own GPU-accelerated Proxmox homelab, and leading teams both in engineering projects and through community service.",
    ],
    facts: [
      {
        label: "Currently leading",
        value: "Paid client service request management platform (web + iOS/Android) at GH Induction Pvt. Ltd",
      },
      {
        label: "Building on the side",
        value: "NCERT Learning Companion (resumable ingestion & local Qwen/Gemma VLM benchmarks)",
      },
      {
        label: "Leadership",
        value: "Leo District Secretary (current); Club President, Leo Club of Sri Sairam Engineering College (2025–2026), District 3241C",
      },
      {
        label: "Location & degree",
        value: "Chennai, India · B.Tech AI & Data Science (Expected May 2027, CGPA 8.67/10)",
      },
    ],
  },
};
