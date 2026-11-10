"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  Sparkles,
  Layers,
  CheckCircle2,
  X,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import { projectsData } from "@/lib/data";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3 border border-indigo-500/20">
            <Layers className="w-3.5 h-3.5" /> Portfolio Showcase
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Explore my real-world applications engineered with Machine Learning, Computer Vision, Generative AI, Streamlit, and full-stack frameworks.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group glass-card rounded-3xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80 flex flex-col justify-between hover:border-indigo-500/40 hover:shadow-2xl transition-all duration-300"
            >
              {/* Card Header & Visual Banner */}
              <div className="p-6 sm:p-8 flex flex-col gap-4">
                
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Featured Project
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Repository"
                      className="p-2 rounded-xl glass-card text-gray-700 dark:text-gray-300 hover:text-indigo-600 hover:scale-110 transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-heading font-bold text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-500 mt-1 font-mono">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets Preview */}
                <ul className="space-y-2 my-2">
                  {project.bullets.slice(0, 3).map((bullet, bIdx) => (
                    <li key={bIdx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 sm:px-8 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-200/60 dark:border-gray-800/60 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 flex items-center gap-1"
                >
                  Read Architecture & Details <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-xs shadow-md hover:shadow-indigo-500/20 flex items-center gap-1.5 transition-all"
                >
                  <Code2 className="w-4 h-4" /> View Code
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-white/20 dark:border-gray-800 shadow-2xl relative max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full glass-card text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>

                <span className="text-xs font-mono font-semibold text-indigo-500 uppercase tracking-wider">
                  Project Deep Dive
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-medium text-purple-400 mt-1">
                  {selectedProject.subtitle}
                </p>

                <p className="text-sm text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                <div className="my-6">
                  <h4 className="text-xs uppercase font-mono font-semibold text-muted-foreground mb-3">
                    Key Features & Technical Achievements
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.bullets.map((bullet, idx) => (
                      <li key={idx} className="text-xs text-foreground flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs uppercase font-mono font-semibold text-muted-foreground mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl glass-card text-foreground font-semibold text-xs border border-gray-300 dark:border-gray-700 flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" /> GitHub Repository
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
