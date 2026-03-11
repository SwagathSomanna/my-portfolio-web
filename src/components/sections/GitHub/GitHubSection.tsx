"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Github, Star, Calendar, Code, ExternalLink } from "lucide-react";

const API_URL = "https://api.github.com/users/SwagathSomanna/repos";
const PROFILE_URL = "https://github.com/SwagathSomanna";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then((data: Repo[]) => {
        const sorted = (Array.isArray(data) ? data : [])
          .filter((r) => !r.name.startsWith("."))
          .sort(
            (a, b) =>
              new Date(b.updated_at).getTime() -
              new Date(a.updated_at).getTime()
          )
          .slice(0, 9);
        setRepos(sorted);
      })
      .catch(() => setRepos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="github"
      className="relative py-24 md:py-32 px-6 bg-background overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            GitHub Work
          </h2>
          <div className="w-24 h-1 bg-accent rounded-full mb-16" />
        </ScrollReveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-32 bg-card border border-white/5 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, i) => (
              <ScrollReveal key={repo.id} delay={i * 0.05} direction="up">
                <motion.a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-card border border-white/5 rounded-xl p-5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 group"
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-heading font-semibold text-text group-hover:text-accent transition-colors truncate">
                      {repo.name}
                    </h3>
                    {repo.name.toLowerCase().includes("samarth") && (
                      <span className="text-[10px] uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded">
                        Highlight
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-muted line-clamp-2 mb-4 min-h-[2.5rem]">
                    {repo.description || "No description"}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <Code className="w-3 h-3" />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(repo.updated_at)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-accent text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Open <ExternalLink className="w-3 h-3" />
                  </span>
                </motion.a>
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-accent/50 text-accent hover:bg-accent/10 transition-all"
            >
              <Github className="w-4 h-4" />
              View Full GitHub Profile
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
