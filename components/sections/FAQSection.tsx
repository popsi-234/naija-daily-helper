"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="section-padding bg-surface-container-lowest/30">
      <div className="container-custom max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-lg"
        >
          <h2 className="heading-2 mb-xs">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-md">
          {faqs.map((faq) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="flex justify-between items-center w-full p-md text-left"
              >
                <span className="font-inter font-semibold text-on-surface text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-on-surface-variant transition-transform duration-300 flex-shrink-0 ml-4",
                    openId === faq.id && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-300",
                  openId === faq.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-md pb-md font-inter text-on-surface-variant text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
