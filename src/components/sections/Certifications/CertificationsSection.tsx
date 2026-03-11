"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Award } from "lucide-react";

const certifications = [
  "AI Powered Interactive Dashboard in Power BI",
  "Python Programming AI Implementation",
  "Excel Basic to Intermediate",
  "Indian Penal Code Management System Journal Publication",
];

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 px-6 bg-secondary-dark overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <ScrollReveal key={cert} delay={i * 0.08} direction="up">
              <motion.div
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(245,197,66,0.15)" }}
                className="bg-card border border-white/5 rounded-xl p-5 flex items-center gap-4 hover:border-accent/30 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Award className="w-5 h-5" />
                </div>
                <p className="text-text font-medium">{cert}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
