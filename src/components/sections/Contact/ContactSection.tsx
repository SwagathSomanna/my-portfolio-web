"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";

const GITHUB_URL = "https://github.com/SwagathSomanna";
const LINKEDIN_URL = "https://www.linkedin.com/in/swagath-somanna";
const EMAIL = "swagathsomanna1718@gmail.com";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-6 bg-secondary-dark overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Contact
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mx-auto mb-16" />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="space-y-6">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center justify-center gap-3 text-text-muted hover:text-accent transition-colors group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="underline decoration-accent/30 underline-offset-4 group-hover:decoration-accent">
                {EMAIL}
              </span>
            </a>
            <p className="flex items-center justify-center gap-3 text-text-muted">
              <MapPin className="w-5 h-5 text-accent/70" />
              Mysuru, Karnataka
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex justify-center gap-4 mt-10">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-text hover:border-accent hover:text-accent transition-all hover:scale-105"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-text hover:border-accent hover:text-accent transition-all hover:scale-105"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
