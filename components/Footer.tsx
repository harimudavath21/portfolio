"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Code, Mail, Heart } from "lucide-react";
import { personalDetails } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-gray-200 dark:border-gray-800 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-heading font-bold text-lg text-foreground">
              Mudavath Hariprasad<span className="text-indigo-500">.</span>
            </span>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              &copy; {new Date().getFullYear()} Mudavath Hariprasad. Built with Next.js, Tailwind CSS & Framer Motion.
            </p>
          </div>

          {/* Center Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={personalDetails.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl glass-card text-muted-foreground hover:text-indigo-500 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalDetails.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl glass-card text-muted-foreground hover:text-indigo-500 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalDetails.socialLinks.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="p-2.5 rounded-xl glass-card text-muted-foreground hover:text-amber-500 transition-colors"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalDetails.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl glass-card text-muted-foreground hover:text-pink-500 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Right Back To Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl glass-card text-foreground hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-110 transition-all border border-gray-200/80 dark:border-gray-800/80 shadow-md flex items-center gap-2 text-xs font-semibold"
          >
            Back to Top <ArrowUp className="w-4 h-4 text-indigo-500" />
          </button>

        </div>
      </div>
    </footer>
  );
}
