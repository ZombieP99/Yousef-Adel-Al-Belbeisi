import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Award, Languages, BookOpen, Clock, Tag, Trophy } from "lucide-react";
import { BIO_DATA, CERTIFICATIONS, Certification } from "../types";

export default function AboutAndCertifications() {
  const [activeTab, setActiveTab] = useState<"education" | "certifications">("education");

  const totalCertHours = 19.5 + 6 + 14.5 + 57.5 + 1; // 98.5 hours total

  return (
    <section className="py-20 bg-zinc-950 border-b border-zinc-900 relative">
      {/* Decorative gradients */}
      <div className="absolute top-[10%] left-[20%] w-[180px] h-[180px] rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center md:text-left mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono rounded-md mb-3">
            <BookOpen size={13} className="text-emerald-400" />
            <span>Academic Background & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            Education & <span className="text-emerald-400">Professional Training</span>
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl font-sans">
            A solid academic foundation in Web Technology and Security coupled with almost 100 hours of specialized front-end, UI/UX, and generative AI certifications.
          </p>
        </div>

        {/* Multi-Section Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Education Card + Language Proficiency (lg:span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Bento Panel */}
            <motion.div 
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="bg-zinc-900/40 hover:bg-zinc-900/60 transition-all border border-zinc-800/80 hover:border-zinc-700/60 p-6 sm:p-8 rounded-xl space-y-5 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-950/50 border border-emerald-500/20 text-emerald-400 rounded-lg">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white font-sans">Academic Degree</h3>
                  <span className="text-xs text-zinc-400 font-mono">Palestine Technical College</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider">
                  Nablus, Palestine
                </div>
                <h4 className="text-base sm:text-lg font-medium text-zinc-100 font-sans leading-snug">
                  Bachelor's Degree in Web Technology and Information Security
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed font-sans">
                  Completed advanced coursework focusing on web server architectures, cryptography principles, safe site execution parameters, SQL/NoSQL databases, and frontend integration models.
                </p>
              </div>
            </motion.div>

            {/* Languages Bento Panel */}
            <motion.div 
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="bg-zinc-900/40 hover:bg-zinc-900/60 transition-all border border-zinc-800/80 hover:border-zinc-700/60 p-6 rounded-xl space-y-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-zinc-850/50 border border-zinc-850 text-emerald-400 rounded-lg">
                  <Languages size={18} />
                </div>
                <h3 className="text-md font-semibold text-white font-sans">Language Proficiency</h3>
              </div>

              <div className="space-y-3">
                {BIO_DATA.languages.map((lang, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b border-zinc-800/40 pb-2 last:pb-0 last:border-none">
                    <span className="text-zinc-200 text-sm font-medium">{lang.name}</span>
                    <span className="text-emerald-400 font-mono text-xs px-2.5 py-0.5 bg-emerald-950/30 border border-emerald-500/20 rounded-md">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Total Certified Power Stats */}
            <div className="bg-gradient-to-r from-emerald-950/20 to-zinc-900 border border-emerald-500/10 p-5 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-emerald-400" />
                <span className="text-xs sm:text-sm text-zinc-300 font-medium font-sans">Accumulated Online Training</span>
              </div>
              <span className="text-base sm:text-lg font-bold text-white font-mono">{totalCertHours} Hours</span>
            </div>

          </div>

          {/* Right Side: Certifications Accordion / List (lg:span-7) */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-2">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-emerald-400" />
                <h3 className="text-md font-semibold text-white font-sans">Professional Certifications</h3>
              </div>
              <span className="text-xs text-zinc-500 font-mono">Udemy Verified Records</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATIONS.map((cert: Certification, index: number) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  key={index}
                  className="bg-zinc-900/30 hover:bg-zinc-900/50 border border-zinc-800/60 hover:border-zinc-700/50 p-5 rounded-xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <h4 className="text-zinc-100 text-sm sm:text-base font-semibold font-sans leading-tight group-hover:text-emerald-400 transition-colors">
                      {cert.title}
                    </h4>
                    
                    {/* Issuer & Duration */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-mono">
                      <span className="text-zinc-500">Issuer:</span>
                      <span className="text-zinc-300 font-medium bg-zinc-850 px-1.5 py-0.2 rounded border border-zinc-800">{cert.issuer}</span>
                      <span className="text-zinc-650">•</span>
                      <div className="flex items-center gap-1">
                        <Clock size={11} className="text-zinc-500" />
                        <span>{cert.duration}</span>
                      </div>
                    </div>

                    {/* Topics covered */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {cert.topics.map((topic, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="inline-flex items-center gap-0.5 text-[10px] font-mono font-medium text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-900"
                        >
                          <Tag size={8} className="text-emerald-500" />
                          <span>{topic}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hidden md:block self-center flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-850 flex items-center justify-center text-zinc-400 group-hover:text-emerald-400 group-hover:border-emerald-500/20 group-hover:bg-emerald-950/20 transition-all">
                      <Award size={14} />
                    </div>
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
