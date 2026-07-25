"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Database,
  Terminal,
  Cpu,
  Eye,
  Table,
  Sparkles,
  Wand2,
  Server,
  Globe,
  Smartphone,
  GitBranch,
  BookOpen,
  BarChart3,
  FileCode,
  Layout,
} from "lucide-react";
import { skillsData } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-indigo-500" />,
  FileCode: <FileCode className="w-5 h-5 text-yellow-500" />,
  Database: <Database className="w-5 h-5 text-blue-500" />,
  Layout: <Layout className="w-5 h-5 text-pink-500" />,
  Cpu: <Cpu className="w-5 h-5 text-purple-500" />,
  Eye: <Eye className="w-5 h-5 text-teal-500" />,
  Brain: <Brain className="w-5 h-5 text-emerald-500" />,
  Table: <Table className="w-5 h-5 text-cyan-500" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-500" />,
  Wand2: <Wand2 className="w-5 h-5 text-fuchsia-500" />,
  Server: <Server className="w-5 h-5 text-indigo-500" />,
  Globe: <Globe className="w-5 h-5 text-sky-500" />,
  Smartphone: <Smartphone className="w-5 h-5 text-green-500" />,
  GitBranch: <GitBranch className="w-5 h-5 text-orange-500" />,
  Terminal: <Terminal className="w-5 h-5 text-indigo-400" />,
  BookOpen: <BookOpen className="w-5 h-5 text-amber-500" />,
  BarChart3: <BarChart3 className="w-5 h-5 text-rose-500" />,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...skillsData.map((s) => s.category)];

  const filteredCategories =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative bg-grid-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3 border border-indigo-500/20">
            <Brain className="w-3.5 h-3.5" /> Technical Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            Tech Stack & <span className="text-gradient">Skills</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A comprehensive overview of programming languages, machine learning frameworks, databases, and development tools I work with.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105"
                  : "glass-card text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200/50 dark:border-gray-800/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((catGroup, idx) => (
            <motion.div
              key={catGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-6 sm:p-8 border border-gray-200/80 dark:border-gray-800/80 flex flex-col gap-6"
            >
              <h3 className="text-xl font-heading font-bold text-foreground border-b border-gray-200 dark:border-gray-800 pb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                {catGroup.category}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {catGroup.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-800/50 hover:border-indigo-500/30 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-white dark:bg-gray-800 shadow-sm">
                          {iconMap[skill.icon] || <Code2 className="w-5 h-5 text-indigo-500" />}
                        </div>
                        <span className="font-semibold text-sm text-foreground group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground font-medium">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden mt-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
