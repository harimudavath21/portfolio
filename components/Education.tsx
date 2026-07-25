"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, CheckCircle, Sparkles, BookOpen } from "lucide-react";
import { educationData, certificationsData } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-grid-pattern overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3 border border-indigo-500/20">
            <GraduationCap className="w-3.5 h-3.5" /> Academic & Credentials
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            My formal engineering background and verified industry certifications in Python and Data Science.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Education Timeline */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-xl font-heading font-bold text-foreground flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-indigo-500" /> Academic Timeline
            </h3>

            <div className="relative border-l-2 border-indigo-500/30 pl-6 ml-3 space-y-8">
              {educationData.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 ring-4 ring-background shadow-md group-hover:scale-125 transition-transform" />

                  <div className="glass-card rounded-2xl p-6 border border-gray-200/80 dark:border-gray-800/80 hover:border-indigo-500/30 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.period}
                      </span>
                      <span className="font-extrabold text-sm text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full">
                        {item.grade}
                      </span>
                    </div>

                    <h4 className="text-lg font-heading font-bold text-foreground">
                      {item.degree}
                    </h4>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-1">
                      {item.institution}
                    </p>

                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl font-heading font-bold text-foreground flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-purple-500" /> Industry Certifications
            </h3>

            <div className="space-y-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6 border border-gray-200/80 dark:border-gray-800/80 hover:border-purple-500/40 transition-all flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-500 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Verified Certification
                      </span>
                      <h4 className="text-base font-heading font-bold text-foreground mt-0.5">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Issued by <span className="font-semibold text-gray-700 dark:text-gray-300">{cert.issuer}</span> ({cert.year})
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-200/50 dark:border-gray-800/50">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
