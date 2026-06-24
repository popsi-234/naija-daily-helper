"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { generateAvatar } from "@/lib/utils";

export default function TestimonialsSection() {
  return (
    <section className="section-padding">
      <div className="container-custom max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-lg"
        >
          <h2 className="heading-2 mb-xs">Trusted by Nigerians Everywhere</h2>
          <p className="text-body">Real people, real utility, every single day.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-md rounded-xl"
            >
              <div className="flex gap-1 mb-sm">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="font-inter text-body-md text-on-surface-variant italic mb-lg leading-relaxed">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                  {generateAvatar(testimonial.name)}
                </div>
                <div>
                  <p className="font-inter font-semibold text-on-surface text-sm">{testimonial.name}</p>
                  <p className="font-inter text-xs text-on-surface-variant">{testimonial.role}</p>
                  <p className="font-mono text-[10px] text-primary uppercase tracking-wider">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
