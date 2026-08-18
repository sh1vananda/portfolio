/**
 * A more personal, less corporate version of the portfolio copy.
 * Keep claims factual, but let the language have a pulse.
 */

import { ResumeData } from "./types";

export const resumeData: ResumeData = {
  name: "Shivananda Reddy Kankanala",
  title: "Software Engineer | Systems & AI",
  summary:
    "Desktop applications, edge systems, local AI tools, and low-level software are the usual territory. I alternate between Rust, Zig, Python, TypeScript, and Go, choosing the language according to the shape of the problem. The interest is in understanding how things work all the way down, then making them useful at the surface.",
  contact: {
    email: "shivanandareddy.kankanala@gmail.com",
    linkedin: "https://www.linkedin.com/in/shivananda-reddy-kankanala/",
    github: "https://github.com/sh1vananda",
  },
  skills: {
    languages: [
      "Python",
      "Rust",
      "TypeScript",
      "Go",
      "Zig",
      "SQL",
      "x86 Assembly",
      "Solidity",
      "C#",
      "Dart",
    ],
    ai: [
      "Agentic Workflows",
      "Local LLMs",
      "Context Engineering",
      "Tool Calling",
      "RAG Pipelines",
    ],
    systems: [
      "Multithreading",
      "Concurrency",
      "Process Isolation",
      "IPC",
      "WebAssembly",
      "REST APIs",
      "Cron Automation",
    ],
    frameworks: [
      "FastAPI",
      "React",
      "Next.js",
      "Node.js",
      "Tauri",
      "Svelte",
      "TailwindCSS",
      "Flutter",
    ],
    databasesInfra: [
      "Cloudflare Workers",
      "Workers KV",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Docker",
      "Git",
      "Linux",
    ],
  },
  experience: [
    {
      company: "Volkswagen Group Digital Solutions",
      position: "Software Engineer Trainee",
      duration: "Nov 2025 – Present",
      description:
        "Enterprise software and backend services in Python and TypeScript, with work spanning architecture, automated testing, and agile delivery.",
    },
    {
      company: "Altibbe Health Pvt. Ltd.",
      position: "Full Stack Blockchain Developer Intern",
      duration: "May 2025",
      description:
        "Solidity contracts and an on-chain audit trail for tamper-resistant certification, connected to existing systems through a Node.js gateway.",
    },
    {
      company: "TimeSlotter Technologies",
      position: "Frontend Developer Intern",
      duration: "Oct 2024 – Dec 2024",
      description:
        "Flutter interfaces translated from Figma, a refactored state tree that reduced CPU use by 40%, and more than ten REST APIs integrated into a product that stayed available.",
    },
    {
      company: "Flixdin",
      position: "Full Stack Developer Intern",
      duration: "May 2024 – July 2024",
      description:
        "Android features in Kotlin, supported by unit tests and automated QA that cut integration bugs before release.",
    },
  ],
  projects: [
    {
      name: "AI Task Planner",
      technologies: [
        "Cloudflare Workers",
        "Workers AI",
        "Workers KV",
        "Google Tasks API",
      ],
      description:
        "An edge-based task planner that generates tasks with AI and synchronizes them with Google Tasks using KV state and idempotent operations.",
      link: "https://github.com/sh1vananda/ai-task-planner",
    },
    {
      name: "Cargo Space",
      technologies: ["Rust", "Rayon", "Tokio", "Local LLMs"],
      description:
        "A multithreaded Rust disk usage analyzer using Rayon for fast directory scanning and local language models for natural-language file queries and cleanup planning.",
      link: "https://github.com/sh1vananda/cargo-space",
    },
    {
      name: "Nebula",
      technologies: ["Zig", "CUDA", "C ABI", "Win32 API"],
      description:
        "A procedural path tracer in Zig with BVH acceleration, CUDA kernel bindings, custom PNG encoding, and Windows desktop API integration.",
      link: "https://github.com/sh1vananda/nebula",
    },
    {
      name: "Sclerite",
      technologies: ["Rust", "WebAssembly", "Cloudflare Workers", "React"],
      description:
        "An edge-native image watermarking engine compiled to WebAssembly for direct RGBA buffer manipulation, with a React client for live previews.",
      link: "https://github.com/sh1vananda/sclerite",
    },
    {
      name: "GUR Engine",
      technologies: ["Rust", "WGPU", "Custom ECS"],
      description:
        "A custom 2D game engine in Rust with proprietary rendering pipelines, an Entity Component System, spatial indexing, and native physics integration.",
      link: "https://github.com/sh1vananda/gur-engine",
    },
    {
      name: "Goo",
      technologies: ["Rust", "Tauri", "React", "TypeScript"],
      description:
        "A cross-platform media tracker in Rust and Tauri with deterministic log parsing, local JSON caching, and secure operating system keyring integration.",
      link: "https://github.com/sh1vananda/goo",
    },
    {
      name: "Project Leach",
      technologies: ["Next.js", "TypeScript", "Web Workers"],
      description:
        "A stateless CMS that stores compressed document payloads in URL routes and uses edge computing for distributed content persistence.",
      link: "https://github.com/sh1vananda/project-leach",
    },
    {
      name: "Lite-ERP",
      technologies: ["Python", "FastAPI", "React", "PostgreSQL"],
      description:
        "A modular ERP engine with FastAPI, React, and PostgreSQL, using low-overhead routing, strict transaction boundaries, and real-time state synchronization.",
      link: "https://github.com/sh1vananda/lite-erp",
    },
    {
      name: "sustAIn",
      technologies: ["Python", "PyTorch", "GNN", "VAE", "NSGA-III"],
      description:
        "A deep learning framework that combines Graph Neural Networks, VAEs, and NSGA-III to optimize sustainable material compositions for cost and performance.",
      link: "https://github.com/sh1vananda/sustain",
    },
    {
      name: "Rust Microkernel",
      technologies: ["Rust", "x86 Assembly"],
      description:
        "A capability-based x86 microkernel with hardware memory protection, strict process isolation, and zero-copy lock-free IPC primitives.",
      link: "https://github.com/sh1vananda/rust-microkernel",
    },
    {
      name: "Path Tracer",
      technologies: ["Rust"],
      description:
        "A Monte Carlo physically based renderer with global illumination, bounding volume hierarchies, and parallelized execution.",
      link: "https://github.com/sh1vananda/rust-path-tracer",
    },
    {
      name: "ls-pro",
      technologies: ["Rust"],
      description:
        "A feature-rich Rust replacement for ls with Git status integration, smart ignoring, and optimized filesystem traversal.",
      link: "https://github.com/sh1vananda/ls-pro",
    },
    {
      name: "Sync-cli",
      technologies: ["Go"],
      description:
        "A cross-platform Go CLI for generating and synchronizing package manifests across different package managers.",
      link: "https://github.com/sh1vananda/sync-cli",
    },
    {
      name: "Local Network Pastebin",
      technologies: ["Go", "JavaScript"],
      description:
        "A secure LAN-only pastebin with an in-memory database, time-based expiration, and CLI and web interfaces.",
      link: "https://github.com/sh1vananda/pastebin",
    },
    {
      name: "HCMS",
      technologies: ["SvelteKit", "TypeScript", "Supabase", "PostgreSQL"],
      description:
        "A self-hosted headless CMS built on PostgreSQL with role-based authentication, Row Level Security, and a modular REST API.",
      link: "https://github.com/sh1vananda/hcms",
    },
    {
      name: "Voice Diary",
      technologies: ["Next.js", "TypeScript", "Local LLMs", "Web Speech API"],
      description:
        "A privacy-focused diary using client-side speech recognition, local AI text processing, and offline-first storage.",
      link: "https://github.com/sh1vananda/voice-diary",
    },
    {
      name: "Godrotted",
      technologies: ["React", "Next.js", "TypeScript", "Sanity.io"],
      description:
        "A curated horror film archive with detailed essays, close readings, custom content schemas, and a vector-based recommendation engine.",
      link: "https://godrotted.site",
    },
    {
      name: "Wiki Deck",
      technologies: ["HTMX", "Python", "Flask", "JavaScript"],
      description:
        "A server-driven Wikipedia discovery application with swipeable feeds built using HTMX, Flask, and minimal client-side JavaScript.",
      link: "https://github.com/sh1vananda/wiki-deck",
    },
    {
      name: "Do Doing Done",
      technologies: ["JavaScript", "Socket.io", "Flask"],
      description:
        "A collaborative task management platform and browser extension using WebSockets for real-time Kanban synchronization.",
      link: "https://github.com/sh1vananda/do-doing-done",
    },
    {
      name: "Atra",
      technologies: ["Next.js", "Firebase"],
      description:
        "A multi-tenant loyalty system with QR-based point transactions, unified digital wallets, and business analytics dashboards.",
      link: "https://github.com/sh1vananda/atra",
    },
    {
      name: "Hyperlocal Chat Application",
      technologies: ["Flutter", "Node.js", "Firebase", "Uber-H3"],
      description:
        "A geofenced real-time chat platform using Uber H3 spatial indexing to optimize backend geospatial queries.",
      link: "https://github.com/sh1vananda/kiwi-hyperlocal-chat",
    },
    {
      name: "Elqen - Decentralized ROSCA System",
      technologies: ["Solidity", "React", "TypeScript", "OpenZeppelin"],
      description:
        "An EVM-based ROSCA system with Solidity smart contracts for trustless fund cycles and a React Web3 interface.",
      link: "https://github.com/sh1vananda/elqen",
    },
    {
      name: "PCOS-Predict",
      technologies: ["Python", "TensorFlow", "Scikit-Learn"],
      description:
        "A clinical classification pipeline for PCOS prediction using SMOTE balancing, TensorFlow, and Scikit-Learn.",
      link: "https://github.com/sh1vananda/pcos-predict",
    },
  ],
};
