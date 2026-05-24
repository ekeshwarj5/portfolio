"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";

type Role = {
  company: string;
  title: string;
  dates: string;
  stack: string[];
  bullets: string[];
  current?: boolean;
};

const roles: Role[] = [
  {
    company: "Equal Identity",
    title: "Full-Stack Developer",
    dates: "Dec 2024 — Present",
    stack: ["React", "TypeScript", "Redux", "MySQL", "AWS"],
    current: true,
    bullets: [
      "Re-architected FI storage with a tiered strategy + MySQL list partitioning — cut AWS RDS from $70K → $45K/mo (35%). Built an orchestrator that auto-restores archived XML to JSON on demand with zero data loss.",
      "Led the RBI v1→v2 schema migration as TSP. Built a dual-version translation layer across 3 FI types so 150+ FIU clients kept consuming data without breakage.",
      "Architected a stateless encrypted consent-launch URL scheme on FinProServer (AES-128-GCM + DEFLATE + Base64URL) with per-product TTL and tamper-proof in-payload expiry — lifted consent completion rate 25%.",
      "Owned frontend E2E for the AMC investor onboarding SDK (config-driven journey) — live in prod with Tata MF, Axis MF, SBI MF.",
      "Driving Angular → React migration of the FinPro portal via a micro-frontend shell pattern (page-by-page rollout, zero downtime).",
      "Built an LLM-powered chatbot in the portal so users self-serve on consent / data delivery issues — cut inbound support and on-call load.",
    ],
  },
  {
    company: "Yelow Autofin",
    title: "Full-Stack Developer",
    dates: "May 2024 — Nov 2024",
    stack: ["React", "Redux", "Django", "PostgreSQL"],
    bullets: [
      "Built the creditworthiness evaluation UI; automated ROI / loan calculation via APIs. Disbursed ₹2 Cr in 10 days post-launch.",
      "Built E2E financing journey UI with Redux (resume-from-last-step); integrated internal APIs and third-party document verification.",
    ],
  },
  {
    company: "Interview Kickstart",
    title: "Applications Engineer 1",
    dates: "Aug 2023 — Oct 2023",
    stack: ["Django", "DRF"],
    bullets: [
      "Designed a randomized assignment algorithm for equitable distribution of support requests across services. Built the supporting backend services in Django / DRF.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="02 — Experience"
          title="Where I've shipped."
          description="Production work that moved real numbers."
        />

        <div className="relative">
          <div className="absolute left-3 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-iron-500/60 via-iron-500/15 to-transparent" />

          <div className="space-y-12">
            {roles.map((r, i) => (
              <motion.div
                key={r.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-12 md:pl-16"
              >
                <div className="absolute left-0 top-2 flex items-center justify-center">
                  <div className="relative">
                    {r.current && (
                      <span className="absolute inset-0 rounded-full bg-iron-400 animate-ping opacity-50" />
                    )}
                    <span
                      className={`relative block w-3 h-3 rounded-full ${
                        r.current
                          ? "bg-iron-400 shadow-[0_0_12px_rgba(255,90,41,0.7)]"
                          : "bg-zinc-600"
                      }`}
                    />
                  </div>
                </div>

                <div className="glass rounded-xl p-6 md:p-7 transition hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-bold text-white">
                        {r.title}{" "}
                        <span className="text-iron-300">@ {r.company}</span>
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      {r.dates}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {r.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] font-mono px-2 py-0.5 rounded border border-white/10 bg-white/5 text-zinc-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-3">
                    {r.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="text-zinc-300 leading-relaxed flex gap-3"
                      >
                        <span className="text-iron-400 mt-2 shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
