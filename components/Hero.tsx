"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  FileText,
  Terminal,
  Brain,
  Sparkles,
  Award,
  Code,
  ExternalLink,
} from "lucide-react";
import { personalDetails } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 dark:bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-purple-600/20 dark:bg-purple-500/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left"
          >
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card w-fit mx-auto lg:mx-0 border border-indigo-500/20 shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-indigo-600 dark:text-indigo-400 uppercase">
                Open for Software & Data Science Roles
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-heading font-extrabold text-foreground tracking-tight leading-[1.1]">
              Hello, I&apos;m{" "}
              <span className="text-gradient">Mudavath Hariprasad</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-300">
              {personalDetails.headline} —{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                {personalDetails.tagline}
              </span>
            </p>

            {/* Bio Summary */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personalDetails.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2"
              >
                View My Projects <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl glass-card text-foreground font-semibold text-sm sm:text-base hover:border-indigo-500/50 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2 border border-gray-200 dark:border-gray-800"
              >
                Contact Me <Mail className="w-4 h-4 text-indigo-500" />
              </a>

              <a
                href="mailto:hariprasad4876@gmail.com?subject=Resume%20Request"
                className="px-5 py-3.5 rounded-xl glass-card text-muted-foreground hover:text-foreground font-medium text-sm hover:scale-[1.02] transition-all flex items-center gap-2 border border-gray-200 dark:border-gray-800"
              >
                <FileText className="w-4 h-4 text-purple-500" /> Request CV
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-4">
              <span className="text-xs uppercase font-mono tracking-widest text-muted-foreground mr-2">
                Profiles:
              </span>
              <a
                href={personalDetails.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-3 rounded-xl glass-card hover:text-indigo-600 hover:border-indigo-500/40 hover:scale-110 transition-all text-gray-600 dark:text-gray-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalDetails.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 rounded-xl glass-card hover:text-indigo-600 hover:border-indigo-500/40 hover:scale-110 transition-all text-gray-600 dark:text-gray-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={personalDetails.socialLinks.leetcode}
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode Profile"
                className="p-3 rounded-xl glass-card hover:text-amber-500 hover:border-amber-500/40 hover:scale-110 transition-all text-gray-600 dark:text-gray-300 font-bold text-xs flex items-center gap-1"
              >
                <Code className="w-5 h-5 text-amber-500" /> LeetCode
              </a>
              <a
                href={personalDetails.socialLinks.hackerrank}
                target="_blank"
                rel="noreferrer"
                aria-label="HackerRank Profile"
                className="p-3 rounded-xl glass-card hover:text-emerald-500 hover:border-emerald-500/40 hover:scale-110 transition-all text-gray-600 dark:text-gray-300 font-bold text-xs flex items-center gap-1"
              >
                <Award className="w-5 h-5 text-emerald-500" /> HackerRank
              </a>
            </div>
          </motion.div>

          {/* Right Column: Visual Feature Showcase / Interactive Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-30 blur-xl animate-pulse-glow" />

              {/* Main Card Container */}
              <div className="relative glass-card rounded-3xl p-6 border border-white/20 dark:border-gray-800/80 shadow-2xl flex flex-col gap-6">
                
                {/* Header Code Snippet Box */}
                <div className="rounded-2xl bg-gray-950 p-4 font-mono text-xs text-gray-300 border border-gray-800 shadow-inner">
                  <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gray-800">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    <span className="ml-auto text-[10px] text-gray-500">engineer.py</span>
                  </div>
                  <p className="text-purple-400">
                    class <span className="text-yellow-300">SoftwareEngineer</span>:
                  </p>
                  <p className="pl-4 text-blue-300">
                    def <span className="text-green-400">__init__</span>(self):
                  </p>
                  <p className="pl-8 text-gray-400">self.name = &quot;Mudavath Hariprasad&quot;</p>
                  <p className="pl-8 text-gray-400">self.degree = &quot;B.Tech CSE (Data Science)&quot;</p>
                  <p className="pl-8 text-gray-400">self.cgpa = 7.41</p>
                  <p className="pl-8 text-indigo-300">
                    self.core = [&quot;Python&quot;, &quot;ML/AI&quot;, &quot;Flask&quot;, &quot;MySQL&quot;]
                  </p>
                </div>

                {/* Interactive Highlight Badges */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl glass-card border border-indigo-500/20 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-foreground">AI & ML</h4>
                      <p className="text-[11px] text-muted-foreground">TensorFlow & OpenCV</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl glass-card border border-purple-500/20 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-foreground">Full Stack</h4>
                      <p className="text-[11px] text-muted-foreground">Flask & MySQL</p>
                    </div>
                  </div>
                </div>

                {/* Featured Project Callout */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900/10 via-purple-900/10 to-transparent border border-indigo-500/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Featured Work
                    </span>
                    <a
                      href="#projects"
                      className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold flex items-center gap-0.5 hover:underline"
                    >
                      View Details <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="font-heading font-bold text-sm text-foreground">
                    Hybrid Serenity Sync
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                    AI Facial Emotion Detection with SHAP Explainable AI & Gen AI wellness recommendations.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
