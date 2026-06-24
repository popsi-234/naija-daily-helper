"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative pt-32 pb-xl px-margin-mobile md:px-margin-desktop overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-sm py-1 px-md mb-md border border-primary/20 bg-primary/10 text-primary rounded-full font-mono text-label-md">
            <Sparkles className="h-3.5 w-3.5" />
            v2.0 Now Live
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-inter text-headline-xl md:text-[56px] lg:text-[64px] mb-sm max-w-4xl tracking-tight text-on-surface"
        >
          All Your Daily Tools in <span className="text-primary">One Place</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-inter text-body-lg text-on-surface-variant mb-lg max-w-2xl"
        >
          The ultimate digital toolkit designed for Nigeria. Track fuel prices, check currency rates, access exam resources, and get AI-powered assistance in seconds.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-3xl mb-lg relative group"
        >
          <div className="absolute inset-y-0 left-md flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for tools like 'Fuel Tracker' or 'JAMB Prep'..."
            className="w-full h-16 pl-14 pr-24 bg-surface-container-low border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-inter text-body-md text-on-surface placeholder:text-on-surface-variant/50"
          />
          <div className="absolute inset-y-0 right-sm flex items-center">
            <Link
              href={searchQuery ? `/tools?search=${encodeURIComponent(searchQuery)}` : "/tools"}
              className="bg-primary text-on-primary font-mono text-label-md h-12 px-md rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center gap-sm"
            >
              Search
            </Link>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-gutter"
        >
          <Link
            href="/tools"
            className="btn-primary text-base"
          >
            Explore Tools
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/auth/register"
            className="btn-secondary text-base"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
