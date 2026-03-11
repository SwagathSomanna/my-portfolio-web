"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Trophy, Medal } from "lucide-react";

const achievements = [
  {
    title: "All India University Games representation",
    icon: Trophy,
  },
  {
    title: "Inter Collegiate Best Physique Overall Champion",
    icon: Medal,
  },
  {
    title: "Kaveri Classic 2024 Best Poser",
    icon: Medal,
  },
];

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-24 md:py-32 px-6 bg-background overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {achievements.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-card border border-accent/20 rounded-xl p-6 text-center hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 transition-all"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <p className="font-heading font-semibold text-text">
                  {item.title}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
