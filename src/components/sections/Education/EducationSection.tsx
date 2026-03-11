"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GraduationCap } from "lucide-react";

const entries = [
  {
    degree: "MCA",
    institution: "Jain Online University",
    period: "2025 – Present",
  },
  {
    degree: "BCA",
    institution: "St Joseph's First Grade College Mysuru",
    period: "CGPA 8.99",
  },
  {
    degree: "Class XII",
    institution: "Jawahar Navodaya Vidyalaya Kodagu",
    period: "",
  },
  {
    degree: "Class X",
    institution: "Jawahar Navodaya Vidyalaya Kodagu",
    period: "",
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 px-6 bg-background overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Education
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {entries.map((entry, i) => (
            <ScrollReveal key={entry.degree + entry.institution} delay={i * 0.08} direction="up">
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                className="bg-card border border-white/5 rounded-xl p-6 hover:border-accent/20 transition-colors flex gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-text">
                    {entry.degree}
                  </h3>
                  <p className="text-text-muted text-sm">{entry.institution}</p>
                  {entry.period && (
                    <p className="text-accent/80 text-sm mt-1 font-mono">
                      {entry.period}
                    </p>
                  )}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
