import React from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, MapPin, Terminal, FileText, ArrowDownRight, Sparkles } from "lucide-react";
import { BIO_DATA } from "../types";

interface HeroProps {
  onScrollToProjects: () => void;
  onScrollToContact: () => void;
}

export default function Hero({ onScrollToProjects, onScrollToContact }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center py-16 md:py-24 border-b border-zinc-800/80 overflow-hidden bg-radial from-zinc-900 via-zinc-950 to-black">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Dynamic Glowing Sphere Accent */}
      <div className="absolute top-[20%] right-[10%] w-[250px] h-[250px] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider rounded-full"
          >
            <Sparkles size={13} className="animate-pulse" />
            <span>Looking for entry-level / junior opportunities</span>
          </motion.div>

          <div className="space-y-3">
            <motion.h4 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-zinc-400 font-mono text-sm uppercase tracking-widest flex items-center gap-2"
            >
              <Terminal size={14} className="text-emerald-500" />
              <span>Hello, my name is</span>
            </motion.h4>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-6xl font-bold font-sans tracking-tight text-white"
            >
              YOUSEF ADEL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500">
                AL-BELBEISI
              </span>
            </motion.h1>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-xl sm:text-2xl font-semibold text-zinc-300"
            >
              Front-End Web Developer
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed font-sans"
          >
            {BIO_DATA.summary}
          </motion.p>

          {/* Quick Stats/Highlights tags */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-zinc-500 border-t border-b border-zinc-800/80 py-4"
          >
            <div className="flex items-center gap-1">
              <MapPin size={13} className="text-emerald-400" />
              <span>{BIO_DATA.location}</span>
            </div>
            <div className="hidden sm:block text-zinc-700">•</div>
            <div className="flex items-center gap-1">
              <Terminal size={13} className="text-emerald-400" />
              <span>React & Vanilla JS Specialist</span>
            </div>
            <div className="hidden sm:block text-zinc-700">•</div>
            <div className="flex items-center gap-1">
              <Sparkles size={13} className="text-emerald-400" />
              <span>AI-Assisted Workflows Expert</span>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={onScrollToProjects}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-450 text-black font-semibold text-sm rounded-lg transition-all duration-200 shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/20 flex items-center gap-2 group cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </button>

            <button
              onClick={onScrollToContact}
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-100 font-semibold text-sm rounded-lg transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <Mail size={16} className="text-emerald-400" />
              <span>Get In Touch</span>
            </button>

            {/* Social Links Panel */}
            <div className="flex items-center gap-2 ml-2">
              <a 
                href={BIO_DATA.githubUrl} 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-lg transition-all"
                title="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href={BIO_DATA.linkedin} 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-lg transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href={`mailto:${BIO_DATA.email}`}
                className="p-3 text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 rounded-lg transition-all"
                title="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Interactive Mock Terminal Code Editor */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:col-span-5 relative w-full h-[380px] sm:h-[420px] rounded-xl border border-zinc-800 bg-zinc-950/90 shadow-2xl overflow-hidden font-mono text-xs flex flex-col"
        >
          {/* Window Chrome Bars */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/80 border-b border-zinc-850">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" />
            </div>
            <span className="text-zinc-500 text-[10px]">yousef-portfolio-config.tsx</span>
            <div className="w-8" />
          </div>

          {/* Code Body */}
          <div className="flex-1 p-5 overflow-y-auto text-zinc-300 space-y-1 bg-black/40">
            <div>
              <span className="text-amber-400">import</span> {"{"} <span className="text-blue-400">Developer</span> {"}"} <span className="text-amber-400">from</span> <span className="text-emerald-400">"yousef-skills"</span>;
            </div>
            <div>
              <span className="text-amber-400">import</span> {"{"} <span className="text-blue-400">Education</span> {"}"} <span className="text-amber-400">from</span> <span className="text-emerald-400">"palestine-college"</span>;
            </div>
            <br />
            <div>
              <span className="text-purple-400">const</span> <span className="text-blue-400">yousef</span> = <span className="text-amber-400">new</span> <span className="text-emerald-400">Developer</span>({"{"}
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">role:</span> <span className="text-emerald-400">"Front-End Developer"</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">degree:</span> <span className="text-emerald-400">"B.Sc. In Web Technology"</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">securityBackground:</span> <span className="text-emerald-400">"Information Security"</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">favoriteStack:</span> ["React", "TypeScript", "Tailwind", "ES6+"],
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">aiEmpowered:</span> <span className="text-amber-400">true</span> <span className="text-zinc-500">// prompt workflows</span>
            </div>
            <div>{"});"}</div>
            
            <br />
            
            <div className="text-zinc-500">// Run performance assessment</div>
            <div>
              <span className="text-blue-400">yousef</span>.<span className="text-yellow-400">buildResponsiveApp</span>({"{"}
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">layout:</span> <span className="text-emerald-400">"Flexbox & Grid"</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">animations:</span> <span className="text-emerald-400">"Framer Motion / Spring-Physics"</span>,
            </div>
            <div className="pl-4">
              <span className="text-zinc-500">optimizations:</span> ["Performance-Conscious Coding", "Lightweight DOM"]
            </div>
            <div>{"});"}</div>

            <br />
            <div className="text-zinc-500 animate-pulse">// Waiting for user inputs...</div>
            <div className="flex items-center gap-1">
              <span className="text-emerald-400">$</span>
              <span className="w-2 h-4 bg-emerald-400 animate-blink" />
            </div>
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2 bg-zinc-900 border-t border-zinc-850 flex items-center justify-between text-[10px] text-zinc-500">
            <span>Terminal: sh</span>
            <span>UTF-8</span>
            <span>TypeScript Configured</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
