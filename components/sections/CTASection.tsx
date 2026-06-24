"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-xl px-margin-mobile md:px-margin-desktop">
      <div className="container-custom max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl glass-card p-lg md:p-xl text-center border-primary/20"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm font-medium text-primary">Start Today</span>
            </div>
            <h2 className="font-inter text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface mb-4">
              Ready to Simplify Your Daily Life?
            </h2>
            <p className="font-inter text-base sm:text-lg text-on-surface-variant mb-8">
              Join over 500,000 Nigerians who trust Naija Daily Helper for their everyday tools and resources.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/tools"
                className="btn-primary w-full sm:w-auto"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="btn-secondary w-full sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
