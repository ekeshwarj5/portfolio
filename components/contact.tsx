"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Code2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "ekeshwarj5@gmail.com",
    href: "mailto:ekeshwarj5@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 95218 73989",
    href: "tel:+919521873989",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "ekeshwarj5",
    href: "https://github.com/ekeshwarj5",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "ekeshwar-jhode",
    href: "https://www.linkedin.com/in/ekeshwar-jhode-9b53a8195/",
  },
  {
    icon: Code2,
    label: "LeetCode",
    value: "Ekeshwarj5 · Knight",
    href: "https://leetcode.com/u/Ekeshwarj5/",
  },
  {
    icon: Code2,
    label: "CodeChef",
    value: "ekeshwarj_5 · 4★",
    href: "https://www.codechef.com/users/ekeshwarj_5",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="06 — Reach out"
          title="Let's build something."
          description="Open to SDE-2 / Full-Stack Developer roles, interesting infra problems, and quick conversations."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group glass rounded-xl p-5 flex items-center gap-4 transition hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 rounded-lg bg-iron-500/15 border border-iron-400/30 text-iron-300 flex items-center justify-center shrink-0 group-hover:bg-iron-500/25 transition">
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    {c.label}
                  </div>
                  <div className="text-white font-medium truncate">
                    {c.value}
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-500 group-hover:text-iron-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
