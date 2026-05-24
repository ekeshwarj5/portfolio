"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="01 — About" title="Same operator. Different bar." />

        <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="relative group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-iron-500 via-iron-400 to-violet-glow opacity-50 blur-xl group-hover:opacity-70 transition" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/ekeshwar.jpg"
                  alt="Ekeshwar Jhode"
                  width={1200}
                  height={1200}
                  priority
                  className="w-full h-auto object-cover grayscale-[0.15] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 font-mono text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-iron-400 animate-pulse" />
                    Bengaluru, IN · UTC+5:30
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-3 space-y-5 text-lg text-zinc-300 leading-relaxed"
          >
            <p>
              I&apos;m a full-stack engineer who treats software like a craft
              — the same way I treat training. Show up. Track the numbers.
              Compound the reps.
            </p>
            <p>
              Currently at{" "}
              <span className="text-white font-medium">Equal Identity</span>,
              working across the stack — frontend, backend, data
              infrastructure. Lately I&apos;ve been exploring{" "}
              <span className="text-white font-medium">system design</span> —
              distributed systems, event-driven architectures, the trade-offs
              that show up at scale. There&apos;s always something new to dig
              into.
            </p>
            <p>
              TypeScript and Python pay the bills; C++ keeps me sharp on
              LeetCode where I hit{" "}
              <span className="text-iron-300 font-medium">
                Knight (top 2%)
              </span>{" "}
              in 2025. Outside of code, the same idea applies — show up, learn
              something, grow a little every day.
            </p>
            <p className="text-zinc-400 italic font-light pt-2">
              &ldquo;Compounding reps — at the gym, in the codebase. Same
              operator. Different bar.&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
