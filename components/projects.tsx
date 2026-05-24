"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: { label: string; value: string }[];
  github?: string;
  demo?: string;
  feature?: boolean;
};

const projects: Project[] = [
  {
    name: "Online Judge",
    tagline: "Distributed code-execution platform",
    description:
      "Microservices over RabbitMQ with K8s autoscaling and a hardened Docker sandbox. Built from scratch to handle competitive-programming-style submission load without dropping a single one.",
    stack: [
      "Node.js",
      "TypeScript",
      "RabbitMQ",
      "Docker",
      "Kubernetes",
      "KEDA",
      "Redis",
      "Socket.IO",
      "OpenTelemetry",
      "Jaeger",
    ],
    highlights: [
      { label: "Load test", value: "2,551 in 60s" },
      { label: "p95 latency", value: "1.57s" },
      { label: "Failures", value: "0" },
      { label: "Autoscale", value: "2 → 20 pods" },
    ],
    github: "https://github.com/ekeshwarj5/online-judge",
    feature: true,
  },
  {
    name: "Semantic Cache",
    tagline: "Vector-similarity cache for LLM apps",
    description:
      "Drop-in cache that retrieves prior LLM responses by embedding cosine match rather than exact key — cuts redundant model calls and tail latency on paraphrased queries. Fully Dockerized.",
    stack: ["Qdrant", "MiniLM", "Ollama", "Docker", "TypeScript"],
    highlights: [
      { label: "Vector DB", value: "Qdrant" },
      { label: "Embeddings", value: "MiniLM" },
      { label: "Model", value: "Ollama 1B" },
      { label: "Hit logic", value: "cosine ≥ τ" },
    ],
    github: "https://github.com/ekeshwarj5",
  },
  {
    name: "LLM Observability Platform",
    tagline: "Event-driven telemetry for LLM apps",
    description:
      "Multi-provider LLM observability with polyglot persistence: Postgres for conversations, ClickHouse for telemetry. Redis Streams as the event bus so the SDK is fire-and-forget and observability never blocks the chat path. At-least-once delivery via ack-after-success.",
    stack: [
      "Next.js 15",
      "Fastify",
      "Vercel AI SDK",
      "Drizzle",
      "Postgres",
      "ClickHouse",
      "Redis Streams",
      "Grafana",
      "Docker",
      "Kubernetes",
    ],
    highlights: [
      { label: "Persistence", value: "PG + ClickHouse" },
      { label: "Event bus", value: "Redis Streams" },
      { label: "Delivery", value: "at-least-once" },
      { label: "Frontend", value: "stream / cancel / resume" },
    ],
    github: "https://github.com/ekeshwarj5/llm-observability",
  },
];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-iron-500/40 via-transparent to-violet-glow/30 opacity-0 group-hover:opacity-100 blur-md transition duration-500" />

      <div className="relative glass rounded-2xl p-6 md:p-8 h-full transition group-hover:-translate-y-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-iron-400 mb-1">
              {p.tagline}
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
              {p.name}
            </h3>
          </div>
          <div className="flex gap-2 shrink-0">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-zinc-400 hover:text-white transition"
              >
                <Github size={16} />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener"
                aria-label="Demo"
                className="p-2 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-zinc-400 hover:text-white transition"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="mt-4 text-zinc-300 leading-relaxed">{p.description}</p>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {p.highlights.map((h) => (
            <div
              key={h.label}
              className="rounded-lg border border-white/5 bg-white/[0.02] p-3"
            >
              <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">
                {h.label}
              </div>
              <div className="mt-1 font-display text-base md:text-lg font-bold text-white">
                {h.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span
              key={s}
              className="text-[11px] font-mono px-2 py-0.5 rounded border border-white/10 bg-white/5 text-zinc-400"
            >
              {s}
            </span>
          ))}
        </div>

        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-flex items-center gap-1.5 text-sm text-iron-300 hover:text-iron-200 font-medium group/link"
          >
            View on GitHub
            <ArrowUpRight
              size={14}
              className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="03 — Projects"
          title="Things I built end-to-end."
          description="Distributed systems, LLM tooling, and infrastructure problems I picked up because they were interesting."
        />

        <div className="grid gap-6 md:gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
