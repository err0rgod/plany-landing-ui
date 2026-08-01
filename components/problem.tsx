"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { PROBLEMS } from "@/lib/constants";

export function Problem() {
  return (
    <section className="section-gap px-4 md:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <div className="mx-auto mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-plany-secondary">The problem</div>
          <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-5xl text-plany-primary">
            Planning shouldn&apos;t feel this hard
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {PROBLEMS.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <div className="h-full rounded-3xl border border-white/10 bg-[#111111] p-8 transition-colors hover:border-white/20 hover:bg-[#151515]">
                <span className="text-sm font-medium text-plany-secondary/70">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-xl font-medium text-plany-primary">{problem.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-plany-secondary">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}