"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { AwsStartupsBadge } from "@/components/aws-startups-badge";
import { Chip } from "@/components/ui/chip";
import { StoreBadges } from "@/components/store-badges";
import { HERO_CHIPS } from "@/lib/constants";
import { PhoneMockup } from "@/components/phone-mockup";

const fadeUp = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

const chipPositions = [
  "left-0 top-[12%] md:left-[2%] animate-float",
  "right-0 top-[22%] md:right-[2%] animate-float-delayed",
  "left-2 bottom-[28%] md:left-[4%] animate-float-delayed",
  "right-0 bottom-[16%] md:right-[2%] animate-float",
];

export function Hero() {
  return (
    <section className="hero-glow relative overflow-visible px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-36">
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-plany-primary backdrop-blur-md transition-colors hover:bg-white/10">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            Plany Timeline is Live
          </div>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mx-auto max-w-4xl text-[3rem] font-medium leading-[1.05] tracking-tight md:text-[5.5rem] text-plany-primary"
        >
          Your day, on a <br className="hidden md:block" /> timeline.
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-plany-secondary md:text-2xl"
        >
          Tasks on a timeline. Reminders that make sense. An AI that asks if you did the thing.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-10 flex justify-center gap-4"
        >
          <StoreBadges />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32 }}
        className="relative mx-auto mt-16 max-w-5xl rounded-3xl border border-white/10 bg-plany-surface/50 p-2 backdrop-blur-sm md:mt-24 md:p-4"
      >
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-black">
          <PhoneMockup />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mt-10 flex justify-center md:mt-14"
      >
        <a
          href="#product"
          className="flex flex-col items-center gap-2 text-plany-secondary transition-colors hover:text-plany-primary"
          aria-label="Scroll to product section"
        >
          <span className="text-overline">See how it works</span>
          <ArrowDown className="h-5 w-5 animate-pulse-soft" />
        </a>
      </motion.div>
    </section>
  );
}
