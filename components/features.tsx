"use client";

import { motion } from "framer-motion";
import {
  Bell,
  Clock,
  LucideIcon,
  MapPin,
  MessageCircle,
  Settings2,
  Sparkles,
} from "lucide-react";
import { FEATURES } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Clock,
  Bell,
  MapPin,
  Sparkles,
  Settings2,
  MessageCircle,
};

export function Features() {
  return (
    <section id="features" className="section-gap px-4 md:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-plany-secondary">Features</div>
          <h2 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl text-plany-primary">
            Built for real days
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-plany-secondary">
            Plan it, do it, own it. No extra noise.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-8 transition-colors hover:border-white/20 hover:bg-[#151515]"
              >
                <div className="mb-6 inline-flex rounded-xl bg-white/5 p-3 text-white ring-1 ring-inset ring-white/10">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-plany-primary">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-plany-secondary">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
