import React, { useRef } from "react";
import { motion } from "motion/react";
import { Terminal, Copy, ExternalLink, Menu, X, ArrowUpRight, Code, Sparkles, Server } from "lucide-react";
import Hero from "./components/Hero";
import AboutAndCertifications from "./components/AboutAndCertifications";
import SkillsGrid from "./components/SkillsGrid";
import InteractivePlayground from "./components/InteractivePlayground";
import ProjectsGallery from "./components/ProjectsGallery";
import ContactSection from "./components/ContactSection";
import { BIO_DATA } from "./types";

export default function App() {
  const academicRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const playgroundRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-300 font-sans selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* Floating Modern Header / Nav Bar */}
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/60 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Developer Dev Tag logo */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded-lg bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold group-hover:border-emerald-500/60 transition-colors">
              &lt;/&gt;
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white tracking-tight leading-none">Yousef Adel</span>
              <span className="text-[10px] font-mono text-emerald-400 mt-1">front-end.exe</span>
            </div>
          </div>

          {/* Nav Controls */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono">
            <button 
              onClick={() => scrollToSection(academicRef)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Credentials
            </button>
            <button 
              onClick={() => scrollToSection(skillsRef)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection(playgroundRef)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Code Sandbox
            </button>
            <button 
              onClick={() => scrollToSection(galleryRef)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Gallery
            </button>
            
            <span className="text-zinc-800">|</span>

            <button 
              onClick={() => scrollToSection(contactRef)}
              className="px-3.5 py-1.5 bg-emerald-950/40 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 rounded-md transition-all cursor-pointer hover:bg-emerald-950/60"
            >
              Hire Me
            </button>
          </nav>

          {/* Micro clock and residency locator at top-right for desktop */}
          <div className="hidden lg:flex items-center gap-3 text-[10px] font-mono text-zinc-550 border-l border-zinc-850 pl-5">
            <span>RESIDENT: GAZA, PS</span>
            <span className="text-zinc-700">•</span>
            <span>GMT+3</span>
          </div>

        </div>
      </header>

      {/* Main Core Document Layout */}
      <main className="relative">
        
        {/* HERO SECTION */}
        <Hero 
          onScrollToProjects={() => scrollToSection(galleryRef)} 
          onScrollToContact={() => scrollToSection(contactRef)} 
        />

        {/* ACADEMIC & EDUCATION TIMELINE */}
        <div ref={academicRef} id="academic">
          <AboutAndCertifications />
        </div>

        {/* TECHNICAL CORE SKILLS */}
        <div ref={skillsRef} id="skills">
          <SkillsGrid />
        </div>

        {/* INTERACTIVE PLAYGROUND SANDBOX */}
        <div ref={playgroundRef} id="sandbox">
          <InteractivePlayground />
        </div>

        {/* REPOSITORIES GALLERY */}
        <div ref={galleryRef} id="gallery">
          <ProjectsGallery />
        </div>

        {/* CONTACT SECTION */}
        <div ref={contactRef} id="contact">
          <ContactSection />
        </div>

      </main>

      {/* FOOTER BAR */}
      <footer className="bg-black border-t border-zinc-900 py-12 text-zinc-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Code size={14} className="text-emerald-400" />
            <span>Handcrafted in Gaza, Palestine | B.Sc Web Technology & Security</span>
          </div>
          
          <div className="text-center md:text-right space-y-1">
            <p className="text-zinc-400 font-sans">
              &copy; {new Date().getFullYear()} Yousef Adel Al-Belbeisi. All rights reserved.
            </p>
            <p className="text-[10px] text-zinc-650">
              Responsive client-side portfolio compiled with Vite, React 19, TypeScript & Custom Spring Physics.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
