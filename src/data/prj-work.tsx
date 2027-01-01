import { awards, paperRecords, publicationLink, type Award, type PublicationLink } from "./references";
import localfoodImg from "../assets/prj-img/local-food.png"
import spotifycuiImg from "../assets/prj-img/spotify-cui.png"
import datastrucImg from "../assets/prj-img/datastructurevis.png"
import marioImg from "../assets/prj-img/mario.png"
import portfolioImg from "../assets/prj-img/portfolio.png"
import flappybirdImg from "../assets/prj-img/flappybird.png"
import chess3dImg from "../assets/prj-img/chess3D.png"
import depguardImg from "../assets/prj-img/depguard.png"
import pulselensImg from "../assets/prj-img/pulselens.png"
import fastmcqImg from "../assets/prj-img/fastmcq.png"
import codeCupImg from "../assets/prj-img/codecup.png"
import mednormImg from "../assets/prj-img/mednorm.png"
import aic2026Img from "../assets/prj-img/aic2026.png"
import tincoImg from "../assets/prj-img/tinco.png"
import lifemateImg from "../assets/prj-img/lifemate.webp"

// Publications
export type Publication = {
  id: string;
  title: string;
  date: string;
  authors: string;
  venue: string;
  venueTag?: string;
  record?: PublicationLink;
  pdf?: string;
  poster?: string;
};

export const publications: Publication[] = [
    {
        id: "cluescope",
        title: "ClueScope: Evidence-Centric Multimodal Video Retrieval for Interactive Search",
        date: "2027",
        authors: "Huy-Hoang Pham-Le, Nhat-Bao Vo, Dong-Quan Ngo-Nguyen, Quoc-Linh Vo, Le-Bao Nguyen-Van, Minh-Triet Tran",
        venue: "MMM 2027 (Track VBS)",
        venueTag: "CORE B Conference",
        record: publicationLink(paperRecords.clueScope),
        pdf: "/papers/ClueScope.pdf",
    },
    {
        id: "cover-kbc",
        title: "COVER-KBC: Evidence-Centric Adaptive Inference for Closed-Book Knowledge Base Construction",
        date: "2026",
        authors: "Quoc-Linh Vo",
        venue: "AKBC Workshop @ EMNLP 2026",
        record: publicationLink(paperRecords.coverKbc),
        pdf: "/papers/AKBC_2026.pdf",
        poster: "/papers/cover-kbc-poster.pdf",
    },
    {
        id: "cad-vr",
        title: "EDGAR: Evidence-Driven Guarded Agentic Retrieval for Video Events",
        date: "2026",
        authors: "Huy-Hoang Pham-Le, Nhat-Bao Vo, Dong-Quan Ngo-Nguyen, Quoc-Linh Vo, Le-Bao Nguyen-Van",
        venue: "SoICT 2026",
        record: publicationLink(paperRecords.edgar),
        pdf: "/papers/CAD_VR.pdf",
        poster: "/papers/edgar-poster.pdf",
    },
];

// Projects
export type ProjectDomain = "AI" | "Web" | "Game" | "App" | "Tool/Infrastructure" | "App/TUI" | "Web3";
export type ProjectSection = "featured" | "archive";

export type Competition = {
  name: string;
  subtitle: string;
  short: string;
  award?: Award;
};

export type Project = {
  id: string;
  title: string;
  date: string;
  domain: ProjectDomain;
  section: ProjectSection;
  description: string;
  summary?: string;
  tags: string[];
  demo: string;
  github: string;
  image: string;
  paper?: string;
  poster?: string;
  competition?: Competition;
};

export const projects: Project[] = [
    {
        id: "p14",
        title: "LifeMate",
        date: "2026",
        domain: "AI",
        section: "featured",
        summary: "An offline assistant that turns spoken Vietnamese into tool calls on a simulated phone. It uses conversation history to reschedule meetings, set reminders and ask for missing details.",
        description:
            "A request like “Dời lịch đó sang thứ Sáu” (“Move it to Friday”) only makes sense in context. LifeMate uses the conversation to identify the event. A fine-tuned PhoWhisper-large model proposes three transcripts. Qwen3.5-4B then plans the task and proposes five possible actions at each step. The agent checks arguments and IDs, votes on complete tool calls, and can ask for missing details before making a change. The language model was adapted with LoRA using supervised fine-tuning and GRPO. The system runs offline in Docker, loading the speech and language models one at a time to limit GPU memory use.",
        tags: ["Python", "PhoWhisper", "Qwen3.5-4B", "LoRA", "GRPO", "vLLM", "Docker"],
        demo: "",
        github: import.meta.env.VITE_LIFEMATE_PUBLIC === "true"
            ? "https://github.com/vquclinh/zaic2026-lifemate"
            : "",
        image: lifemateImg,
        competition: {
            name: "Zalo AI Challenge 2026",
            subtitle: "Public test: 71.85",
            short: "Zalo AI Challenge 2026",
        },
    },
    {
        id: "p10",
        title: "AIC26-Retrieval",
        date: "2026",
        domain: "AI",
        section: "featured",
        description:
            "A video retrieval project by team APCS ⊕ CNTN for Division A of the Ho Chi Minh City AI Challenge. The event poster is available below. Technical materials remain private.",
        tags: ["AI", "Computer Vision", "Competition"],
        demo: "",
        github: "",
        image: aic2026Img,
        competition: {
            name: "AI Challenge 2026",
            subtitle: "Division A",
            award: awards.aiChallenge,
            short: "AI Challenge 2026",
        },
        poster: "/AIC2026_poster.pdf",
    },
    {
        id: "p11",
        title: "FastMCQ Agent",
        summary: "A Vietnamese question-answering system that reserves extra reasoning for the hardest multiple-choice questions to stay within a fixed compute budget.",
        date: "2026",
        domain: "AI",
        section: "featured",
        description:
            "FastMCQ Agent is a Vietnamese multiple-choice question answering system, built for the Student HackAIthon 2026 (BTC evaluation) to answer open-domain Vietnamese MCQs under a fixed model and compute budget. It is a dynamic full-system reasoning agent rather than a single-shot baseline: a base predictor first answers every question for full coverage, a selective router then sends only the hardest, highest-value questions to two reasoning layers — V12B (option-permutation debiasing) and V13 (multi-layer programmatic, content-first, and least-to-most reasoning) — supported by symbolic/programmatic solvers and an evidence module, and a conservative selector merges all candidates, overriding the base answer only when confident.",
        tags: ["Python", "Docker", "LLM", "OpenRouter", "NLP", "Vietnamese"],
        demo: "",
        github: "https://github.com/vquclinh/FastMCQ-Agent",
        image: fastmcqImg,
        competition: {
            name: "Vietnamese Student HackAIthon 2026",
            subtitle: "BTC Evaluation",
            award: awards.hackaithon,
            short: "HackAIthon 2026",
        },
    },
    {
        id: "p12",
        title: "MedNorm-VI",
        date: "2026",
        domain: "AI",
        section: "featured",
        description:
            "MedNorm-VI is a Vietnamese clinical information extraction and ontology normalization system, built for the Viettel AI Race 2026 (Track 2) to read clinical notes and emit structured entities, clinical assertions, and governed ICD-10 / RxNorm codes under a hard 9B deployed-parameter ceiling. It runs four frozen open-weight models fully offline — Qwen3-8B, SapBERT-XLMR, ClinLinker-KB-GP and a ViHealthBERT mention expert, 8.73B parameters total — with no external API and no training at run time. Extraction fuses three proposal sources (the mention expert, three specialized Qwen passes, and governed alias matches) into a finite span lattice that a constrained verifier accepts, rejects or retypes by index, followed by deterministic span resolution and a clause-scoped assertion pass. Linking then reformulates each mention into multiple query views, retrieves small diversified candidate sets via sparse character n-grams and two biomedical encoders, prunes on evidenced ontology conflicts, and lets a set-wise reranker choose one governed concept or explicitly NONE. Two failure modes are structurally impossible rather than merely unlikely: the model never emits a character offset, so every span is a literal slice of the source, and never emits a code, so every candidate comes from the governed knowledge base.",
        tags: ["Python", "PyTorch", "LLM", "NLP", "Entity Linking", "Vietnamese"],
        demo: "",
        github: "https://github.com/vquclinh/MedNorm-VI",
        image: mednormImg,
        competition: {
            name: "Ontological Reasoning in Medical Knowledge Retrieval",
            subtitle: "Track 2",
            short: "Viettel AI Race 2026",
        },
    },
    {
        id: "p13",
        title: "Tinco",
        date: "2026",
        domain: "Web3",
        section: "featured",
        description:
            "Tinco is a neutral rental-deposit escrow for Vietnamese students, built on Avalanche for Team1 Vietnam UniHack 2026. Students moving to Ho Chi Minh City or Hanoi often lose deposits to fake room listings, or have them withheld at move-out with no proof and no one to rule on it. Tinco locks the deposit in a smart contract on Avalanche C-Chain instead of the landlord's pocket. Only the tenant can confirm move-in, so fake landlords never get paid and no-shows are refunded automatically. Move-in photos are fingerprinted on-chain. In a dispute, the undisputed share is refunded in the same transaction, and a mediator chosen by both sides can only split the rest, never keep it. To help the mediator decide, a vision model compares move-in and move-out photos in an AI damage report paid per use: 0.10 USDC over x402, settled on Avalanche. Students need no wallet and no AVAX: gas is sponsored through ERC-2771 meta-transactions with EIP-712 signatures, and a keeper resolves every missed deadline. Five verified contracts (escrow, forwarder, soulbound landlord badge, EIP-3009 test USDC and an ERC-4626 yield vault) run live on Avalanche Fuji behind a bilingual Next.js app with a judge demo and a live solvency page.",
        tags: ["Solidity", "Avalanche", "Next.js", "TypeScript", "viem", "Hardhat", "OpenRouter", "Tailwind CSS"],
        demo: "https://youtu.be/a-UfakoDMwY",
        github: "https://github.com/vquclinh/tinco-deposit-escrow",
        image: tincoImg,
        competition: {
            name: "Team1 Vietnam UniHack 2026",
            subtitle: "Avalanche",
            short: "UniHack 2026",
        },
    },
    {
        id: "p0",
        title: "PulseLens",
        date: "2026",
        domain: "AI",
        section: "featured",
        description:
            "Evidence-backed market intelligence workspace for fast-moving sectors. A 14-node multi-agent pipeline collects live web data via Bright Data, extracts atomic facts, verifies every claim against its verbatim source, scores sentiment with FinBERT, triangulates across sources, and assembles a structured market report. Applies 11 peer-reviewed NLP methods (SAFE, FActScore, STORM, Self-RAG, FLARE, Multi-HyDE, etc.). Includes a full React analyst workspace with Signal Radar, Evidence Explorer, Pricing Intelligence, Company Lens, and grounded RAG chat.",
        tags: ["Python", "FastAPI", "LangGraph", "React", "TypeScript", "Supabase", "Bright Data", "Multi-Agent", "RAG", "FinBERT", "OpenRouter", "Tailwind CSS"],
        demo: "",
        github: "https://github.com/vquclinh/PulseLens",
        image: pulselensImg,
        competition: {
            name: "Web Data UNLOCKED Hackathon",
            subtitle: "Track 2: Finance & Market Intelligence",
            short: "Web Data UNLOCKED",
        },
    },
    { 
        id: "p1",
        title: "DepGuard AI",
        date: "2026",
        domain: "Tool/Infrastructure",
        section: "featured",
        description:
            "DepGuard AI is an autonomous multi-agent system built to keep your project's dependencies safe and up to date. Its mission is to eliminate the manual effort and human error of dependency upgrades by letting a team of specialized AI agents collaborate from start to finish. The ScannerAgent maps your dependencies while the WatchdogAgent detects CVEs and outdated versions, then the ScoutAgent reads changelogs to find breaking changes, the PatchAgent rewrites your code, and the ProjectChecker and RepairAgent verify and auto-fix the result. Working together, these agents keep projects secure, current, and buildable with minimal developer intervention.",
        tags: ["FastAPI", "React", "Multi-Agent", "LLM Orchestration", "AST Parsing", "Tree-sitter"],
        demo: "",
        github: "https://github.com/vquclinh/DepGuard-AI",
        image: depguardImg,
    },
    {
        id: "p3",
        title: "Spotify Console UI (Spotty)",
        date: "2026",
        domain: "App/TUI",
        section: "featured",
        description:
            "Spotty is a modern, keyboard-driven Spotify client built entirely in Rust that runs straight in your terminal. It delivers the full Spotify experience — playback control, library browsing, search, queue management, device transfer, and synced lyrics — all without a browser or Electron overhead. Under the hood, it uses rspotify for the Spotify Web API, librespot for native audio streaming, and ratatui for a smooth, responsive TUI layout. The app follows a clean async architecture with Tokio, separating the network worker, audio player, and UI into independent layers communicating through channels. Spotty was built to prove that a polished, feature-complete music client doesn't need a GUI — just good engineering.",
        tags: [ "Rust", "TUI", "Spotify API", "CLI"],
        demo: "https://www.youtube.com/watch?v=VLUd_-fLCo4",
        github: "https://github.com/vquclinh/console-spotify",
        image: spotifycuiImg,
    },
    {   
        id: "p2",
        title: "Smart Food Tour Assistant",
        date: "2025",
        domain: "AI",
        section: "archive",
        description:
            "Local Food is an AI-powered web application that helps travelers discover and enjoy the authentic culinary scene of Ho Chi Minh City. Built on a Multi-Agent System, it uses a Supervisor Agent to route requests to specialized agents — a Food Finder, a Location Expert, and an Itinerary Synthesizer — that together craft personalized, day-by-day food tours. The objective is to connect food lovers with genuine local vendors and hidden gems that ordinary guides overlook, with an interactive map, multilingual support (English & Vietnamese), and customizable schedules. Its broader impact is to promote HCMC's culinary tourism, boost small family-run eateries, and preserve traditional Saigonese food culture.",
        tags: ["Multi-Agent", "RAG", "React", "TypeScript", "Supabase", "LLM", "UI/UX"],
        demo: "https://www.youtube.com/watch?v=vMBRyovw7f8&t=39s",
        github: "https://github.com/namkiet/CS252-Web-Project-Group-XXX",
        image: localfoodImg,
    },
    {
        id: "p7",
        title: "Super Mario Game",
        date: "2025",
        domain: "Game",
        section: "archive",
        description:
            "MarioG is a 2D platformer inspired by the classic Super Mario Bros., built from scratch in modern C++17 with the SFML library. It recreates the iconic side-scrolling experience — running, jumping, collecting coins, smashing blocks, and defeating enemies across handcrafted levels — while serving as a study in game architecture. Featuring an event-driven design (eventpp), modular entity, collision, and camera systems, a reusable UI toolkit, and network support for multiplayer, MarioG shows how clean software engineering and component-based design combine to build a maintainable, extensible game.",
        tags: ["C++", "SFML", "OOP", "Design Patterns", "Multiplayer", "Game AI"],
        demo: "https://www.youtube.com/watch?v=rL0__nTDCJM",
        github: "https://github.com/Anhdung1478/MarioG",
        image: marioImg,
    },
    
    {
        id: "p4",
        title: "Data Structures Visualization",
        date: "2025",
        domain: "App",
        section: "archive",
        description:
        "RayViz is an interactive C++/Raylib application built to make abstract data structures tangible. The objective is to turn complex concepts — Singly Linked Lists, Hash Tables, self-balancing AVL Trees, and Graphs — into clear, real-time animations. Users perform operations like insertion, deletion, search, AVL rotations, hash collision handling, and graph algorithms (Dijkstra's shortest path, Kruskal's MST), watching each step unfold with informative cues. Features include drag-and-drop graph nodes, adjustable animation speed, step-by-step mode, and light/dark themes. We built RayViz to bridge the gap between theory and intuition, helping students and learners see how data structures truly work and behave.",
        tags: ["C++", "SFML", "Algorithms"],
        demo: "https://www.youtube.com/watch?v=GDleKKIrUWU",
        github: "https://github.com/AmnO-O/Data-Structures-Visualization",
        image: datastrucImg,
    },
    {
    id: "p5",
        title: "The Code Cup",
        date: "2026",
        domain: "App",
        section: "archive",
        description:
            "The Code Cup is a native Android coffee-ordering application built with Kotlin and Jetpack Compose. The app delivers a complete offline customer journey — browsing a 12-drink menu, searching and filtering products, customizing drink size, ice, and espresso shots, managing favorites, adding items to a persistent cart, checking out, and tracking ongoing or completed orders. It also includes loyalty stamps, reward-point accumulation, reward redemption, editable user profiles, order receipts, and one-tap reordering from purchase history. The application follows a pragmatic Clean MVVM architecture with Room, Repository Pattern, Coroutines, StateFlow, Material 3, and lifecycle-aware state management. All customer data, orders, rewards, and preferences are stored locally, while transactional operations ensure that checkout, reward allocation, and redemption remain consistent and safe.",
        tags: [ "Kotlin", "Jetpack Compose", "Android", "Room", "MVVM", "Material 3" ],
        demo: "https://www.youtube.com/watch?v=cdRv2seNAU8",
        github: "github.com/vquclinh/TheCupCoffee",
        image: codeCupImg,
    },
    {
        id: "p8",
        title: "Chess Game 3D",
        date: "2024",
        domain: "Game",
        section: "archive",
        description:
            "A 3D chess game in C++ and SFML with custom Blender-modeled pieces, full rule enforcement, and an interactive board rendered in 3D perspective.",
        tags: ["C++", "SFML", "Blender", "3D", "Game"],
        demo: "",
        github: "https://github.com/vquclinh/Chess-3D",
        image: chess3dImg,
    },
    {
        id: "p6",
        title: "Portfolio Website",
        date: "2026",
        domain: "Web",
        section: "archive",
        description:
            "This portfolio — built with React, TypeScript, and Tailwind CSS, featuring a project showcase, memories section, and personal timeline.",
        tags: ["React", "TypeScript", "Tailwind CSS", "UI/UX"],
        demo: "",
        github: "https://github.com/vquclinh/Portfolio-Web",
        image: portfolioImg,
    },
    {
        id: "p9",
        title: "Flappy Bird Game",
        date: "2024",
        domain: "Game",
        section: "archive",
        description:
            "A Flappy Bird clone in C++ and SFML with smooth physics, procedural pipe generation, and high score tracking.",
        tags: ["C++", "SFML", "Game"],
        demo: "",
        github: "https://github.com/vquclinh/FlappyBirdGame",
        image: flappybirdImg,
    },
];

// Skills
export const skills = [
  "React", "TypeScript", "Tailwind CSS", "UI/UX Design", "Figma", "HTML/CSS",
  "Python", "Rust", "C/C++", "Node.js", "FastAPI", "REST API", "System Design",
  "PyTorch", "LangChain", "LangGraph", "Git", "Docker", "Linux",
  "OpenRouter",
];
