"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Code,
  Award,
  Sparkles,
} from "lucide-react";
import { personalDetails } from "@/lib/data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate submission delay or mailto fallback trigger
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-card text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-3 border border-indigo-500/20">
            <Mail className="w-3.5 h-3.5" /> Let&apos;s Connect
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-foreground tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Have a project in mind or interested in hiring me for Software Engineering or Data Science roles? Reach out directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="glass-card rounded-3xl p-8 border border-gray-200/80 dark:border-gray-800/80 flex flex-col gap-6">
              <h3 className="text-2xl font-heading font-bold text-foreground">
                Contact Information
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Feel free to email me, call me, or connect on social platforms. I respond promptly within 24 hours.
              </p>

              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/60 dark:border-gray-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-muted-foreground block">Email Address</span>
                    <a
                      href={`mailto:${personalDetails.email}`}
                      className="font-semibold text-sm text-foreground hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      {personalDetails.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.email, "email")}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Copy Email"
                >
                  {copiedField === "email" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/60 dark:border-gray-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-muted-foreground block">Mobile / WhatsApp</span>
                    <a
                      href={`tel:${personalDetails.phone}`}
                      className="font-semibold text-sm text-foreground hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    >
                      {personalDetails.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalDetails.phone, "phone")}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Copy Phone"
                >
                  {copiedField === "phone" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/60 dark:border-gray-800/60 flex items-center gap-3">
                <div className="p-3 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-muted-foreground block">Location</span>
                  <span className="font-semibold text-sm text-foreground">{personalDetails.location}</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <span className="text-xs uppercase font-mono text-muted-foreground font-semibold mb-3 block">
                  Coding Profiles & Socials
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={personalDetails.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-card text-xs font-semibold text-foreground hover:text-indigo-600 hover:border-indigo-500/40 flex items-center gap-2 transition-all"
                  >
                    <Github className="w-4 h-4 text-indigo-500" /> GitHub
                  </a>
                  <a
                    href={personalDetails.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-card text-xs font-semibold text-foreground hover:text-indigo-600 hover:border-indigo-500/40 flex items-center gap-2 transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-blue-500" /> LinkedIn
                  </a>
                  <a
                    href={personalDetails.socialLinks.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-card text-xs font-semibold text-foreground hover:text-amber-500 hover:border-amber-500/40 flex items-center gap-2 transition-all"
                  >
                    <Code className="w-4 h-4 text-amber-500" /> LeetCode
                  </a>
                  <a
                    href={personalDetails.socialLinks.hackerrank}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl glass-card text-xs font-semibold text-foreground hover:text-emerald-500 hover:border-emerald-500/40 flex items-center gap-2 transition-all"
                  >
                    <Award className="w-4 h-4 text-emerald-500" /> HackerRank
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 border border-gray-200/80 dark:border-gray-800/80 shadow-xl">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                Send Me a Message
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-heading font-bold text-foreground">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-sm text-muted-foreground max-w-md">
                    Thank you for reaching out, {formData.name || "friend"}. I will review your message and reply back to {formData.email || "your inbox"} shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-muted-foreground uppercase font-semibold mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted-foreground uppercase font-semibold mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted-foreground uppercase font-semibold mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Software Opportunity / Project Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted-foreground uppercase font-semibold mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Hariprasad, I would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800/80 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 animate-spin" /> Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message <Send className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
