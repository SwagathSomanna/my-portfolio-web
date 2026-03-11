"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "15+", label: "Technologies Used" },
  { value: "4+", label: "Certifications Earned" },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 0.3], [50, -30]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.8]);

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-24 md:py-32 px-6 bg-secondary-dark overflow-hidden"
    >
      <motion.div
        style={{ y: bgY, opacity }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/3 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            About
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-12" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-lg text-text-muted leading-relaxed mb-16">
            Motivated and detail-oriented BCA graduate passionate about data
            analysis, machine learning, and business intelligence. Skilled in
            Python, SQL, Power BI, and Excel with experience solving real-world
            analytical problems.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={0.15 + i * 0.1} direction="up">
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-card border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-colors"
              >
                <p className="font-heading text-2xl sm:text-3xl font-bold text-accent mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-text-muted">{stat.label}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
