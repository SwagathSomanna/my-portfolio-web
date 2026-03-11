"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ChevronDown } from "lucide-react";

const projects = [
  {
    id: "drug-target",
    title: "Drug-Target Interaction Prediction using ML and Deep Learning",
    description:
      "Developed a hybrid predictive pipeline combining Machine Learning models (SVM, Random Forest, Logistic Regression, Gradient Boosting) with Deep Learning models (CNN, RNN, Bi-LSTM, Graph Neural Networks) to analyze complex drug-protein interactions.",
    highlights: [
      "Dataset curation from ChEMBL, BindingDB and DrugBank",
      "Feature engineering using ECFP fingerprints and RDKit descriptors",
      "Hyperparameter tuning with Grid Search and Bayesian Optimization",
      "Achieved 99.8% accuracy using Random Forest",
      "Built a Flask web interface for prediction visualization",
    ],
    chartLabel: "Model accuracy comparison",
    chartValues: [99.8, 98.2, 97.5, 96.8, 95.1],
    chartLabels: ["RF", "SVM", "GB", "CNN", "Bi-LSTM"],
  },
  {
    id: "samarth",
    title: "Samarth Agri Climate Q&A Prototype",
    description:
      "Built an intelligent Streamlit-based system that answers climate and agriculture related queries using real government datasets.",
    highlights: [
      "NLP query extraction",
      "Rainfall deviation analysis",
      "Crop production ranking",
      "Temperature yield correlation",
      "Interactive visualizations",
    ],
    chartLabel: "Feature usage",
    chartValues: [85, 92, 78, 88, 95],
    chartLabels: ["NLP", "Rainfall", "Crop", "Temp", "Viz"],
  },
];

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-6 bg-secondary-dark overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Projects
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1} direction="up">
              <motion.div
                layout
                initial={false}
                className="bg-card border border-white/5 rounded-xl overflow-hidden hover:border-accent/20 transition-colors"
                whileHover={{ y: -2 }}
              >
                <button
                  onClick={() =>
                    setExpandedId(expandedId === project.id ? null : project.id)
                  }
                  className="w-full text-left p-6 md:p-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
                >
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-semibold text-text mb-2">
                      {project.title}
                    </h3>
                    <p className="text-text-muted text-sm md:text-base line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  <motion.span
                    animate={{ rotate: expandedId === project.id ? 180 : 0 }}
                    className="inline-flex items-center gap-1 text-accent text-sm shrink-0"
                  >
                    {expandedId === project.id ? "Less" : "More"}
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {expandedId === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-8 pb-8 border-t border-white/5 pt-6 space-y-6">
                        <p className="text-text-muted">{project.description}</p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {project.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-2 text-sm text-text"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <div className="bg-black/30 rounded-lg p-4">
                          <p className="text-xs text-text-muted mb-3 font-mono">
                            {project.chartLabel}
                          </p>
                          <div className="flex items-end gap-2 h-24">
                            {project.chartValues.map((v, j) => (
                              <motion.div
                                key={j}
                                initial={{ height: 0 }}
                                animate={{ height: `${(v / 100) * 100}%` }}
                                transition={{
                                  duration: 0.8,
                                  delay: j * 0.05,
                                }}
                                className="flex-1 min-w-[24px] bg-gradient-to-t from-accent/80 to-accent rounded-t"
                                title={`${project.chartLabels[j]}: ${v}%`}
                              />
                            ))}
                          </div>
                          <div className="flex gap-2 mt-2">
                            {project.chartLabels.map((l) => (
                              <span
                                key={l}
                                className="text-xs font-mono text-text-muted flex-1 text-center"
                              >
                                {l}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
