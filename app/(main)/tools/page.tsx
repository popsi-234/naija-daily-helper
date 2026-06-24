"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, Fuel, Zap, Clock, BookOpen, GraduationCap,
  Building2, Briefcase, Bot, Receipt, Calculator, Languages,
  Search, ArrowRight, Grid3X3,
} from "lucide-react";
import { tools, categories } from "@/lib/data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, Fuel, Zap, Clock, BookOpen, GraduationCap,
  Building2, Briefcase, Bot, Receipt, Calculator, Languages,
  Grid3X3,
};

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "all" || tool.category.toLowerCase() === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-background animated-bg">
      <Navbar />
      <div className="pt-24 sm:pt-28 pb-16">
        <div className="container-custom max-w-[1280px] mx-auto">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h1 className="heading-1 mb-4">Tools Directory</h1>
            <p className="text-body">
              Your digital companion for the Nigerian ecosystem. Discover calculators, AI assistants, and utility tools.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search for tools (e.g., Naira Converter, AI Legal Bot...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-glow w-full h-14 pl-12"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => {
              const CatIcon = iconMap[cat.icon] || Grid3X3;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-medium transition-all",
                    activeCategory === cat.id
                      ? "bg-primary text-on-primary"
                      : "glass-card text-on-surface-variant hover:text-on-surface hover:border-primary/30"
                  )}
                >
                  <CatIcon className="h-4 w-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool, index) => {
              const Icon = iconMap[tool.icon] || Bot;
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="glass-card-hover p-6 h-full flex flex-col rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", tool.color)}>
                        <Icon className="h-6 w-6" />
                      </div>
                      {tool.isNew && (
                        <span className="text-[10px] font-mono font-bold uppercase bg-tertiary/20 text-tertiary px-2 py-1 rounded">
                          NEW
                        </span>
                      )}
                      {tool.isPopular && (
                        <span className="text-[10px] font-mono font-bold uppercase bg-primary/20 text-primary px-2 py-1 rounded">
                          POPULAR
                        </span>
                      )}
                    </div>
                    <h3 className="font-inter text-headline-md text-on-surface mb-2">{tool.name}</h3>
                    <p className="font-inter text-body-sm text-on-surface-variant flex-grow mb-4">{tool.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <span className="font-mono text-label-sm text-primary uppercase tracking-wider">
                        {tool.category}
                      </span>
                      <button className="flex items-center gap-1 font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">
                        Open Tool <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-16">
              <Search className="h-12 w-12 text-on-surface-variant/30 mx-auto mb-4" />
              <h3 className="font-inter text-lg font-semibold text-on-surface mb-2">No tools found</h3>
              <p className="font-inter text-sm text-on-surface-variant">Try adjusting your search or filter criteria.</p>
            </div>
          )}

          {/* Request Tool */}
          <div className="mt-12 glass-card p-8 text-center rounded-xl">
            <h3 className="heading-3 mb-3">Need a custom tool?</h3>
            <p className="text-body max-w-lg mx-auto mb-6">
              If there&apos;s a utility you&apos;d like to see added, let our developers know.
            </p>
            <button className="btn-primary">
              Request a Feature
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
