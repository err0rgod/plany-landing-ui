"use client";

import { motion } from "framer-motion";
import { StoreBadges } from "@/components/store-badges";

export function Cta() {
  return (
    <section className="section-gap px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-[#111111] px-6 py-16 text-center md:px-16 md:py-24"
      >
        <h2 className="text-4xl font-medium tracking-tight md:text-6xl text-plany-primary">
          Try it on your next busy day.
        </h2>
        <p className="mt-6 text-lg text-plany-secondary">Free to start. No card needed.</p>
        <div className="mt-10 flex justify-center">
          <StoreBadges />
        </div>
      </motion.div>
    </section>
  );
}