import React, { useState } from "react";
import { motion } from "motion/react";
import { Terminal, Lightbulb, Box, Code2, Bot, Layers, CheckCircle2 } from "lucide-react";
import { SKILLS, Skill } from "../types";

export default function SkillsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "frontend" | "tools" | "other">("all");
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  const filteredSkills = SKILLS.filter(
    (skill) => selectedCategory === "all" || skill.category === selectedCategory
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "frontend":
        return <Code2 size={16} className="text-emerald-400" />;
      case "tools":
        return <Bot size={16} className="text-emerald-400" />;
      default:
        return <Layers size={16} className="text-emerald-400" />;
    }
  };

  return (
    <section className="py-20 bg-zinc-900/20 border-b border-zinc-900 relative">
      <div className="absolute top-[20%] right-[10%] w-[200px] h-[200px] rounded-full bg-emerald-500/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono rounded-md mb-3">
            <Terminal size={13} className="text-emerald-400" />
            <span>Interactive Skills Inventory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight">
            Technical <span className="text-emerald-400">Core Stack</span>
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl font-sans">
            Filtered capabilities, language skills, and AI-assisted workflows. Toggle categories to explore individual micro-skills and practical experiences.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-zinc-800 pb-4">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 text-xs sm:text-sm font-medium font-mono rounded-lg border transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-emerald-500/10 border-emerald-550/40 text-emerald-400"
                : "border-transparent bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            All Areas ({SKILLS.length})
          </button>
          <button
            onClick={() => setSelectedCategory("frontend")}
            className={`px-4 py-2 text-xs sm:text-sm font-medium font-mono rounded-lg border transition-all cursor-pointer ${
              selectedCategory === "frontend"
                ? "bg-emerald-500/10 border-emerald-550/40 text-emerald-400"
                : "border-transparent bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            Core Front-End ({SKILLS.filter(s => s.category === "frontend").length})
          </button>
          <button
            onClick={() => setSelectedCategory("tools")}
            className={`px-4 py-2 text-xs sm:text-sm font-medium font-mono rounded-lg border transition-all cursor-pointer ${
              selectedCategory === "tools"
                ? "bg-emerald-500/10 border-emerald-550/40 text-emerald-400"
                : "border-transparent bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            AI & Productivity ({SKILLS.filter(s => s.category === "tools").length})
          </button>
          <button
            onClick={() => setSelectedCategory("other")}
            className={`px-4 py-2 text-xs sm:text-sm font-medium font-mono rounded-lg border transition-all cursor-pointer ${
              selectedCategory === "other"
                ? "bg-emerald-500/10 border-emerald-550/40 text-emerald-400"
                : "border-transparent bg-transparent text-zinc-400 hover:text-white"
            }`}
          >
            Principles & Methodologies ({SKILLS.filter(s => s.category === "other").length})
          </button>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill: Skill, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              key={skill.name}
              className="bg-zinc-950/60 border border-zinc-850 hover:border-zinc-700/80 p-5 rounded-xl transition-all relative overflow-hidden group"
              onMouseEnter={() => setActiveHoverId(skill.name)}
              onMouseLeave={() => setActiveHoverId(null)}
            >
              {/* Subtle visual gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/[0.01] to-emerald-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="flex items-start justify-between mb-3 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg group-hover:border-zinc-700 transition-colors">
                    {getCategoryIcon(skill.category)}
                  </div>
                  <h3 className="font-semibold text-zinc-100 group-hover:text-white transition-colors text-sm sm:text-base font-sans">
                    {skill.name}
                  </h3>
                </div>
                <div className="text-zinc-500 font-mono text-xs font-semibold group-hover:text-emerald-400 transition-colors">
                  {skill.level}%
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden mb-3.5 relative z-10">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" 
                />
              </div>

              {/* Skill details explanation */}
              <div className="text-xs text-zinc-400 leading-relaxed font-sans relative z-10">
                {skill.details}
              </div>

              {/* Active hover decorative element */}
              <div className={`absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${activeHoverId === skill.name ? "w-full" : "w-0"}`} />
            </motion.div>
          ))}
        </div>

        {/* Focus Banner (Prompt Workflow Highlight) */}
        <div className="mt-12 p-6 sm:p-8 bg-zinc-900/30 border border-zinc-800/80 rounded-2xl flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-1.5 max-w-2xl text-center md:text-left">
            <h4 className="text-sm font-semibold text-zinc-200 font-sans flex items-center justify-center md:justify-start gap-1.5">
              <Bot size={15} className="text-emerald-400" />
              <span>Synthesizing Human Code and Artificial Intelligence</span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
              Certified via <b>200 Days of GenAI Mastery</b>. I configure and pair-code recursively with tools like Gemini and Custom GPT models to dramatically boost iteration speeds, write safer boilerplate code, and implement precise UI layouts in modern React.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-emerald-500/10 bg-emerald-950/20 px-4 py-2.5 rounded-lg flex-shrink-0">
            <CheckCircle2 size={16} className="text-emerald-400" />
            <span className="text-xs text-emerald-300 font-mono font-medium uppercase tracking-wider">AI-Vetted Workflow</span>
          </div>
        </div>

      </div>
    </section>
  );
}
