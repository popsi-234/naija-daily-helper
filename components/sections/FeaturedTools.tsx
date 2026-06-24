"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp, Fuel, Zap, Bot, Briefcase, Clock,
  ArrowRight, Sparkles,
} from "lucide-react";
import { tools } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, Fuel, Zap, Bot, Briefcase, Clock,
};

export default function FeaturedTools() {
  const featuredTools = tools.slice(0, 6);

  return (
    <section className="section-padding bg-surface-container-lowest/30">
      <div className="container-custom max-w-[1280px] mx-auto">
        <div className="flex justify-between items-end mb-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-2 mb-xs">Featured Utilities</h2>
            <p className="text-body">The most used tools by the community</p>
          </motion.div>
          <Link
            href="/tools"
            className="text-primary font-bold flex items-center gap-1 hover:underline text-sm"
          >
            View all tools <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {featuredTools.map((tool, index) => {
            const Icon = iconMap[tool.icon] || Sparkles;
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="glass-card-hover p-md rounded-xl flex flex-col h-full group cursor-pointer">
                  <div className="flex justify-between items-start mb-md">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${tool.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    {tool.isNew && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-primary/20 text-primary px-2 py-1 rounded">
                        BETA
                      </span>
                    )}
                    {tool.isPopular && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-tertiary/20 text-tertiary px-2 py-1 rounded">
                        POPULAR
                      </span>
                    )}
                  </div>
                  <h3 className="font-inter text-headline-md text-on-surface mb-xs">{tool.name}</h3>
                  <p className="font-inter text-body-sm text-on-surface-variant flex-grow">
                    {tool.description}
                  </p>
                  <div className="mt-auto pt-md flex items-center justify-between border-t border-white/5">
                    <span className="font-mono text-label-sm text-primary uppercase tracking-wider">
                      {tool.category}
                    </span>
                    <span className="text-on-surface-variant group-hover:text-primary transition-colors flex items-center gap-xs text-sm">
                      Open Tool <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
