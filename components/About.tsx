"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Users,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { personalDetails, softSkillsData } from "@/lib/data";

const softSkillsIconMap: Record<string, React.ReactNode> = {
  "Attention to Detail": <CheckCircle2 className="w-5 h-5 text-indigo-500" />,
  "Problem Solving": <Lightbulb className="w-5 h-5 text-amber-500" />,
  "Team Collaboration": <Users className="w-5 h-5 text-purple-500" />,
  Communication: <MessageSquare className="w-5 h-5 text-pink-500" />,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" /> Professional Background
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A passionate Data Science & Software Engineering graduate driven by analytical problem-solving and software engineering excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Education & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Main Education Highlight Card */}
            <div className="glass-card rounded-3xl p-8 border border-indigo-500/20 relative overflow-hidden group hover:border-indigo-500/40 transition-all shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all" />
              
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                <GraduationCap className="w-7 h-7" />
              </div>

              <span className="text-xs font-mono tracking-wider text-indigo-600 dark:text-indigo-400 uppercase font-semibold">
                Degree & Specialization
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mt-1">
                {personalDetails.degree}
              </h3>

              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">
                {personalDetails.institution}
              </p>

              <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
                <div>
                  <span className="text-xs text-muted-foreground block">Timeline</span>
                  <span className="font-semibold text-sm text-foreground">{personalDetails.years}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-muted-foreground block">Academic Standing</span>
                  <span className="font-extrabold text-lg text-indigo-600 dark:text-indigo-400">
                    CGPA: {personalDetails.cgpa}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {personalDetails.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800/60 text-center"
                >
                  <span className="font-heading font-extrabold text-2xl sm:text-3xl text-gradient block">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bio Story & Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-card p-8 rounded-3xl border border-gray-200/80 dark:border-gray-800/80 flex flex-col gap-6">
              <h3 className="text-2xl font-heading font-bold text-foreground">
                Building Reliable & User-Centric Tech
              </h3>
              
              <div className="space-y-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                <p>
                  As a Computer Science & Engineering graduate specializing in Data Science, I bridge the gap between intelligent algorithmic decision-making and robust web software development.
                </p>
                <p>
                  My work combines hands-on expertise in Python, TensorFlow, and OpenCV with full-stack development using Flask, SQL databases, and responsive modern web architectures.
                </p>
                <p>
                  Whether training computer vision models with Explainable AI or architecting full-stack integrity and workflow applications, I focus on clean code, testability, and real-world impact.
                </p>
              </div>

              {/* Soft Skills Badges */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <h4 className="text-xs uppercase font-mono tracking-wider text-muted-foreground font-semibold mb-4">
                  Core Soft Skills & Strengths
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {softSkillsData.map((skill, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl glass-card border border-gray-200/60 dark:border-gray-800/60 flex items-center gap-2.5 hover:border-indigo-500/30 transition-colors"
                    >
                      {softSkillsIconMap[skill.name] || <Award className="w-5 h-5 text-indigo-500" />}
                      <span className="text-xs font-semibold text-foreground">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
