import React from "react";
import {
  ComputerVisionCover,
  FastApiAsyncCover,
  MernApiCover,
  NextJsCachingCover,
  RagArchitectureCover,
  WebSecurityCover,
} from "./LearningVisuals";

export type LearningCategory =
  | "All"
  | "AI & RAG"
  | "Full-Stack"
  | "Computer Vision"
  | "Security";

export interface LearningSectionBlock {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface LearningArticle {
  slug: string;
  title: string;
  category: Exclude<LearningCategory, "All">;
  readTime: string;
  publishedLabel: string;
  summary: string;
  cover: React.ReactNode;
  sourceLabel: string;
  sourceUrl: string;
  sections: LearningSectionBlock[];
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  "All",
  "AI & RAG",
  "Full-Stack",
  "Computer Vision",
  "Security",
];

export const LEARNING_ARTICLES: LearningArticle[] = [
  {
    slug: "beyond-naive-rag-semantic-retrieval-qdrant-langchain",
    title: "Beyond Naive RAG: Hybrid Retrieval, Chunking & Context Windows with Qdrant",
    category: "AI & RAG",
    readTime: "5 min read",
    publishedLabel: "AI Engineering Notes",
    summary:
      "Why blind fixed-size chunking weakens LLM accuracy, and how parent-child windowing, payload filtering, and hybrid search improve document QA pipelines.",
    cover: <RagArchitectureCover />,
    sourceLabel: "Qdrant Engineering Articles",
    sourceUrl: "https://qdrant.tech/articles/",
    sections: [
      {
        heading: "Why Naive Fixed-Size Chunking Fails",
        body: "Splitting uploaded PDFs or documentation blindly every 500 tokens often cuts tables, definitions, and code blocks in half. When a user asks a nuanced question, top-K vector search retrieves isolated fragments without the surrounding reasoning the LLM needs.",
        bullets: [
          "Parent-child windowing: embed smaller, focused child chunks for sharp semantic matching, then pass the larger parent paragraph to the LLM.",
          "Metadata & payload filtering: attach document IDs, section headings, and page indices in Qdrant so queries narrow scope before scoring vectors.",
        ],
      },
      {
        heading: "Combining Dense Semantics with Exact Keyword Recall",
        body: "Dense embeddings capture conceptual intent well, but exact identifiers—API names, error codes, or product titles—often slip through pure cosine similarity. Pairing dense vectors with sparse/BM25 keyword retrieval and re-ranking the top candidates produces noticeably more reliable answers.",
      },
      {
        heading: "Key Implementation Pattern",
        body: "Keep ingestion, vector indexing, and prompt assembly decoupled inside FastAPI services so chunk sizes, embedding models, and Qdrant collection schemas can evolve independently without rewriting the chat UI.",
      },
    ],
  },
  {
    slug: "async-concurrency-patterns-in-fastapi-for-llm-apis",
    title: "Designing Non-Blocking Async LLM & Database Endpoints in FastAPI",
    category: "AI & RAG",
    readTime: "4 min read",
    publishedLabel: "Backend Notes",
    summary:
      "Understanding FastAPI's async event loop vs sync threadpools when orchestrating vector database lookups, PostgreSQL persistence, and streaming LLM calls.",
    cover: <FastApiAsyncCover />,
    sourceLabel: "FastAPI Async Concurrency Docs",
    sourceUrl: "https://fastapi.tiangolo.com/async/",
    sections: [
      {
        heading: "Async Event Loop vs Blocking I/O",
        body: "FastAPI runs async path operations directly on the ASGI event loop. Calling a synchronous blocking HTTP client or database driver inside an `async def` route stalls every concurrent user request on that worker.",
        bullets: [
          "Use async-native clients (`httpx.AsyncClient`, async Qdrant client, async SQLAlchemy) inside `async def` endpoints.",
          "If a library such as PDF parsing or OpenCV is CPU-bound or synchronous, keep it in a regular `def` endpoint or offload via threadpool so the event loop stays responsive.",
        ],
      },
      {
        heading: "Streaming Responses for Better Perceived Latency",
        body: "LLM inference can take several seconds to complete full generation. Streaming tokens incrementally over HTTP lets Next.js frontends render answers immediately as they arrive instead of waiting on a single slow payload.",
      },
    ],
  },
  {
    slug: "nextjs-app-router-server-components-and-caching",
    title: "Server vs Client Boundaries & Explicit Caching in Next.js App Router",
    category: "Full-Stack",
    readTime: "5 min read",
    publishedLabel: "Frontend Architecture",
    summary:
      "Keeping heavy logic in Server Components, isolating interactive client leaves, preventing hydration mismatch, and using predictable cache boundaries.",
    cover: <NextJsCachingCover />,
    sourceLabel: "Next.js Official Blog",
    sourceUrl: "https://nextjs.org/blog",
    sections: [
      {
        heading: "Pushing \"use client\" to Interactive Leaves",
        body: "In the Next.js App Router, components render on the server by default and serialize into an RSC payload. Marking a top-level page as a Client Component unnecessarily pulls large static markup and dependencies into the browser bundle.",
        bullets: [
          "Keep layouts, page shells, and static content as Server Components.",
          "Only add `\"use client\"` on leaves that genuinely need state, event handlers, or motion hooks (navigation menus, filters, interactive animations).",
        ],
      },
      {
        heading: "Predictable Hydration & Navigation Performance",
        body: "Reading `window` or `sessionStorage` differently during SSR and initial client hydration causes layout shifts or hydration warnings. Guard browser-only checks cleanly in effects or lightweight pre-paint checks, and rely on Next.js `<Link>` routes for instant transitions.",
      },
    ],
  },
  {
    slug: "mobilenetv3-and-opencv-preprocessing-for-grain-vision",
    title: "Preparing Reliable Image Datasets & Normalization Pipelines for MobileNetV3",
    category: "Computer Vision",
    readTime: "4 min read",
    publishedLabel: "Vision Notes",
    summary:
      "Practical takeaways from agricultural grain classification: clean region cropping, consistent NumPy/OpenCV preprocessing, and matching TorchVision transforms.",
    cover: <ComputerVisionCover />,
    sourceLabel: "PyTorch TorchVision MobileNetV3 Docs",
    sourceUrl: "https://pytorch.org/vision/stable/models/mobilenetv3.html",
    sections: [
      {
        heading: "Data Consistency Beats Model Complexity",
        body: "Lightweight backbones like MobileNetV3 achieve strong classification accuracy only when training and inference images undergo identical preprocessing. Inconsistent background lighting, aspect distortion, or uncropped tray edges introduce noise that degrades accuracy.",
        bullets: [
          "Crop tightly around annotated grain regions of interest (ROI) using OpenCV before saving dataset splits.",
          "Handle BGR-to-RGB color channel conversion explicitly when passing OpenCV arrays into PyTorch tensors.",
        ],
      },
      {
        heading: "Matching Normalization to Pre-Trained Weights",
        body: "TorchVision bundles exact resize, center-crop, and ImageNet mean/std normalization transforms alongside pre-trained MobileNetV3 weights. Reusing the exact inference transform spec prevents subtle train/serve skew.",
      },
    ],
  },
  {
    slug: "rest-api-validation-and-auth-boundaries-in-mern",
    title: "Structuring Modular REST APIs, JWT Auth & Schema Validation in Node/Express",
    category: "Full-Stack",
    readTime: "4 min read",
    publishedLabel: "Full-Stack Notes",
    summary:
      "Keeping Express routes clean, validating request bodies with Zod before hitting MongoDB, and handling cookie-based JWT auth reliably across client and server.",
    cover: <MernApiCover />,
    sourceLabel: "OWASP Top 10 Security Standards",
    sourceUrl: "https://owasp.org/www-project-top-ten/",
    sections: [
      {
        heading: "Validating Inputs Before Persistence",
        body: "Trusting raw JSON request bodies leads to silent bugs and unexpected Mongoose cast errors. Validating payloads at the route boundary with strict schemas ensures malformed inputs fail fast with clear `400` responses.",
        bullets: [
          "Separate Express routers, controller logic, and Mongoose models cleanly into feature modules.",
          "Return consistent JSON error envelopes so React forms can surface exact validation hints.",
        ],
      },
      {
        heading: "Safer Auth State Between React & Express",
        body: "Storing session tokens in `HttpOnly` cookies paired with proper CORS credentials and middleware route guards prevents client-side script access while keeping authenticated API requests seamless.",
      },
    ],
  },
  {
    slug: "defensive-web-and-network-security-fundamentals",
    title: "Defensive Security Takeaways from Network & Application Vulnerability Labs",
    category: "Security",
    readTime: "4 min read",
    publishedLabel: "Security Notes",
    summary:
      "Core defensive lessons from Fortinet FCF & FCA labs and modern web security practices: least privilege, strict validation, and supply-chain awareness.",
    cover: <WebSecurityCover />,
    sourceLabel: "OWASP Web Security Top Ten",
    sourceUrl: "https://owasp.org/www-project-top-ten/",
    sections: [
      {
        heading: "Defense in Depth Across Network & App Layers",
        body: "Network security fundamentals and application engineering reinforce each other. Even behind firewalls and HTTPS, every backend endpoint must enforce authentication, authorization, and strict payload limits.",
        bullets: [
          "Apply least privilege across database users, cloud storage buckets, and API keys.",
          "Never trust client-supplied identifiers without checking ownership on the server.",
        ],
      },
      {
        heading: "Inspecting Dependencies & Build Configs",
        body: "Modern JavaScript/Python apps depend on dozens of third-party packages and build configuration files. Keeping lockfiles audited, avoiding arbitrary `eval`-style scripts, and reviewing config diffs protect development environments as well as production deployments.",
      },
    ],
  },
];
