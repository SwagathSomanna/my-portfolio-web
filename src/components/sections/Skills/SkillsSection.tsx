"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const categories = [
  {
    title: "Programming",
    items: ["Python", "PHP"],
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Data Analytics",
    items: ["SQL", "Power BI", "Excel"],
    color: "from-accent-secondary/20 to-accent-secondary/5",
  },
  {
    title: "Languages",
    items: ["English", "Kannada", "Hindi"],
    color: "from-accent/15 to-transparent",
  },
];

const levels: Record<string, number> = {
  Python: 90,
  PHP: 70,
  SQL: 92,
  "Power BI": 88,
  Excel: 85,
  English: 95,
  Kannada: 100,
  Hindi: 80,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-6 bg-background overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Skills
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="grid gap-12 md:grid-cols-3">
          {categories.map((cat, catIndex) => (
            <ScrollReveal key={cat.title} delay={catIndex * 0.1} direction="up">
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-card border border-white/5 rounded-xl p-6 hover:border-accent/20 transition-all duration-300"
              >
                <h3 className="font-heading text-lg font-semibold text-accent mb-6">
                  {cat.title}
                </h3>
                <div className="space-y-5">
                  {cat.items.map((item, i) => {
                    const level = levels[item] ?? 80;
                    return (
                      <div key={item}>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-text">{item}</span>
                          <span className="font-mono text-accent/80">
                            {level}%
                          </span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                            className="h-full bg-gradient-to-r from-accent to-accent-secondary rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
