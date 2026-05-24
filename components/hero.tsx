"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Github, Linkedin, FileText, Code2 } from "lucide-react";
import { MeshBg } from "./ui/mesh-bg";
import { AnimatedCounter } from "./ui/animated-counter";

const taglines = [
  "Engineer by trade.",
  "Disciplined by default.",
  "Builds systems. Lifts heavy.",
];

function Typewriter() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = taglines[idx];
    const speed = deleting ? 30 : 55;
    const t = setTimeout(() => {
      if (!deleting) {
        if (text.length < full.length) setText(full.slice(0, text.length + 1));
        else setTimeout(() => setDeleting(true), 1800);
      } else {
        if (text.length > 0) setText(full.slice(0, text.length - 1));
        else {
          setDeleting(false);
          setIdx((i) => (i + 1) % taglines.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <span className="text-iron-300 font-mono">
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-iron-300 ml-1 -mb-[3px] animate-blink" />
    </span>
  );
}

type Stat = {
  label: string;
  note: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  title?: string;
};

const stats: Stat[] = [
  { label: "LeetCode rating", value: 2025, note: "Knight · top 2%" },
  { title: "ACM-ICPC", label: "Regionalist · 2020", note: "World's most prestigious coding competition" },
  { label: "TechGig Code Gladiators", value: 21, prefix: "#", note: "Global · 4L+ participants" },
  { label: "CODEVENTURE prize", value: 50, prefix: "₹", suffix: "k", note: "2nd runner-up · 6k+" },
];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      <MeshBg />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-iron-400 mb-6 flex items-center gap-3"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-iron-400 animate-pulse" />
          Available for SDE-2 / Full-Stack Developer roles
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
        >
          <span className="text-white">Ekeshwar</span>{" "}
          <span className="gradient-text">Jhode.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-8 text-xl md:text-2xl text-zinc-300 max-w-3xl font-light"
        >
          Full-stack engineer building <span className="text-white font-medium">distributed systems</span>,{" "}
          <span className="text-white font-medium">LLM platforms</span>, and{" "}
          <span className="text-white font-medium">high-performance backends</span>.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-3 text-lg md:text-xl h-7"
        >
          <Typewriter />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-iron-500 hover:bg-iron-400 text-white font-medium transition shadow-[0_0_30px_rgba(255,90,41,0.35)] hover:shadow-[0_0_40px_rgba(255,90,41,0.5)]"
          >
            View projects
            <ArrowDown
              size={16}
              className="group-hover:translate-y-0.5 transition"
            />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-white transition"
          >
            <FileText size={16} /> Resume
          </a>
          <a
            href="https://github.com/ekeshwarj5"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-white transition"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ekeshwar-jhode-9b53a8195/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-white transition"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href="https://leetcode.com/u/Ekeshwarj5/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 hover:border-iron-400/50 hover:bg-white/5 text-white transition"
          >
            <Code2 size={16} /> LeetCode
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-xl p-4 md:p-5 transition hover:-translate-y-0.5"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums leading-none">
                {s.title ? (
                  <span className="gradient-text">{s.title}</span>
                ) : (
                  <AnimatedCounter
                    value={s.value ?? 0}
                    prefix={s.prefix}
                    suffix={s.suffix}
                  />
                )}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-zinc-500 font-mono">
                {s.label}
              </div>
              <div className="mt-1 text-xs text-iron-300/80">{s.note}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-600 z-10"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
