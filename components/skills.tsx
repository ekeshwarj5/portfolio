"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";

const groups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C++"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Fastify", "Django", "DRF", "Flask"],
  },
  {
    title: "Frontend",
    items: ["React", "Redux", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Cloud / Infra",
    items: ["AWS (RDS)", "Docker", "Kubernetes", "KEDA", "RabbitMQ"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "ClickHouse", "Qdrant"],
  },
  {
    title: "AI / ML",
    items: [
      "Ollama",
      "OpenAI",
      "RAG",
      "Vector search",
      "MiniLM embeddings",
      "Prompt engineering",
    ],
  },
  {
    title: "Observability",
    items: ["OpenTelemetry", "Jaeger", "Grafana"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="04 — Toolkit"
          title="The stack."
          description="What I reach for, by category."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass rounded-xl p-5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-6 bg-iron-400" />
                <h3 className="font-mono text-xs uppercase tracking-wider text-iron-300">
                  {g.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="text-sm font-mono px-2.5 py-1 rounded border border-white/10 bg-white/[0.02] text-zinc-300 hover:border-iron-400/40 hover:text-white transition"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
