"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Briefcase, GraduationCap } from "lucide-react";

const items = [
  {
    type: "course" as const,
    icon: GraduationCap,
    title: "Data Analysis and AI Implementation",
    org: "Office Masters and Be10x",
    period: "2025 – Present",
    points: [
      "Python programming",
      "Excel automation",
      "SQL database queries",
      "Power BI dashboard development",
    ],
  },
  {
    type: "intern" as const,
    icon: Briefcase,
    title: "Intern",
    org: "RankBook Learning and Solutions",
    period: "2025",
    points: [
      "Developed React components",
      "Integrated REST APIs",
      "Improved UI performance",
      "Debugged frontend issues",
    ],
  },
];

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  return (
    <section
      ref={ref}
      id="experience"
      className="relative py-24 md:py-32 px-6 bg-secondary-dark overflow-hidden"
    >
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />
          <div className="space-y-12">
            {items.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15} direction="left">
                <motion.div
                  className="relative flex gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent/60 bg-card text-accent">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 pb-2">
                    <h3 className="font-heading font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="text-accent/90 text-sm">{item.org}</p>
                    <p className="text-text-muted text-sm mb-3">{item.period}</p>
                    <ul className="space-y-1">
                      {item.points.map((p) => (
                        <li
                          key={p}
                          className="text-text-muted text-sm flex items-center gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-accent/70" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
