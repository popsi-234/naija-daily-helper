"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function StatsSection() {
  return (
    <section className="w-full bg-surface-container-lowest/50 backdrop-blur-sm border-y border-white/5 py-lg">
      <div className="container-custom max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-lg text-center">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="font-inter text-headline-lg text-primary mb-xs">{stat.value}</div>
            <div className="font-mono text-label-md text-on-surface-variant uppercase tracking-widest">
              {stat.label}
            </div>
            <div className="font-inter text-body-sm text-on-surface-variant/60 mt-xs">
              {stat.description}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
