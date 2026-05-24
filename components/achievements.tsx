"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Award,
  Star,
  Crown,
  Target,
  Zap,
  Hash,
} from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

const items = [
  {
    icon: Trophy,
    title: "Knight on LeetCode",
    detail: "Max rating 2025 · top 2% globally",
    meta: "2025",
    href: "https://leetcode.com/u/Ekeshwarj5/",
  },
  {
    icon: Crown,
    title: "ACM-ICPC Regionalist",
    detail: "World's most prestigious coding competition",
    meta: "2020",
  },
  {
    icon: Award,
    title: "2nd Runner-up · CODEVENTURE",
    detail: "₹50k prize · 6k+ participants",
    meta: "2022",
  },
  {
    icon: Star,
    title: "4★ on CodeChef",
    detail: "Max rating 1974",
    meta: "1974",
    href: "https://www.codechef.com/users/ekeshwarj_5",
  },
  {
    icon: Medal,
    title: "Global Rank 21",
    detail: "TechGig Code Gladiators · 4 Lakh+ participants",
    meta: "2022",
  },
  {
    icon: Target,
    title: "Global Rank 756",
    detail: "TCS CodeVita Round 2 · 1 Lakh+ participants",
    meta: "2022",
  },
  {
    icon: Zap,
    title: "Global Rank 1,766",
    detail: "Google Kick Start Round A · 17.5k+ participants",
    meta: "2022",
  },
  {
    icon: Hash,
    title: "Qualified Round 2",
    detail: "Meta Hacker Cup · annual open coding competition",
    meta: "2022",
  },
  {
    icon: Target,
    title: "Global Rank 385",
    detail: "IICC Round 2 · 89k+ participants",
    meta: "2022",
  },
];

export function Achievements() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="05 — Hall of records"
          title="PRs that didn't get merged."
          description="Personal records. Different kind of rep."
        />

        {(() => {
          const [headline, ...rest] = items;
          const HIcon = headline.icon;
          return (
            <>
              {/* Spotlight card */}
              <motion.a
                href={headline.href}
                target="_blank"
                rel="noopener"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="group relative block mb-8"
              >
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-iron-500/50 via-iron-400/20 to-violet-glow/40 opacity-60 blur-md group-hover:opacity-90 transition duration-500" />
                <div className="relative glass rounded-2xl p-8 md:p-10 overflow-hidden">
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-30 group-hover:opacity-50 transition duration-500"
                    style={{
                      background:
                        "radial-gradient(circle, #ff5a29 0%, transparent 70%)",
                      filter: "blur(40px)",
                    }}
                  />
                  <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
                    <div className="shrink-0">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-2xl bg-iron-400/40 blur-xl" />
                        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-iron-400 to-iron-600 border border-iron-300/50 text-white flex items-center justify-center shadow-[0_0_40px_rgba(255,90,41,0.5)] group-hover:scale-105 transition">
                          <HIcon size={40} strokeWidth={2} />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-iron-300 bg-iron-500/15 border border-iron-400/30 px-2 py-0.5 rounded">
                          Spotlight
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          {headline.meta}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                        {headline.title}
                      </h3>
                      <p className="mt-2 text-zinc-300 md:text-lg">
                        {headline.detail}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-sm text-iron-300 group-hover:text-iron-200">
                        Visit profile
                        <span className="transition group-hover:translate-x-1">
                          →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.a>

              {/* Sub-heading */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 mb-5 mt-2"
              >
                <span className="h-px w-6 bg-zinc-700" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  More milestones
                </span>
              </motion.div>

              {/* Compact grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {rest.map((it, i) => {
                  const Icon = it.icon;
                  const Tag: React.ElementType = it.href ? "a" : "div";
                  const linkProps = it.href
                    ? { href: it.href, target: "_blank", rel: "noopener" }
                    : {};
                  return (
                    <motion.div
                      key={it.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.35, delay: i * 0.04 }}
                    >
                      <Tag
                        {...linkProps}
                        className="group block glass rounded-xl p-4 h-full transition hover:-translate-y-0.5"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-lg bg-iron-500/15 border border-iron-400/25 text-iron-300 flex items-center justify-center shrink-0 group-hover:bg-iron-500/25 transition">
                            <Icon size={16} />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-display text-sm font-bold text-white leading-tight">
                              {it.title}
                            </h4>
                            <p className="mt-1 text-[12px] text-zinc-400 leading-snug">
                              {it.detail}
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-zinc-600">
                              {it.meta}
                            </p>
                          </div>
                        </div>
                      </Tag>
                    </motion.div>
                  );
                })}
              </div>
            </>
          );
        })()}
      </div>
    </section>
  );
}
