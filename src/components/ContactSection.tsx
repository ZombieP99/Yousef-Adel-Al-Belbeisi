import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Check, Copy, Linkedin, Github, MessageSquareText, Globe } from "lucide-react";
import { BIO_DATA } from "../types";

export default function ContactSection() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // States for copy feedback
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(BIO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(BIO_DATA.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMessage) return;

    setIsSubmitting(true);
    
    // Simulate API pipeline endpoint dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset after brief highlight
      setFormName("");
      setFormEmail("");
      setFormSubject("");
      setFormMessage("");
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section className="py-20 bg-zinc-950 text-white relative">
      <div className="absolute bottom-[10%] right-[20%] w-[200px] h-[200px] rounded-full bg-emerald-500/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-805 text-zinc-400 text-xs font-mono rounded-md mb-3">
            <MessageSquareText size={13} className="text-emerald-400" />
            <span>Connect & Collaborate</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight">
            Get In <span className="text-emerald-400">Touch</span>
          </h2>
          <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-2xl font-sans">
            Ready to contribute to dynamic software products and team workflows immediately. Let's discuss open roles, code contributions, or professional opportunities!
          </p>
        </div>

        {/* Form and Info Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column — lg:span-5 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Copy Contact Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-zinc-200 font-sans mb-3 flex items-center gap-2">
                <Globe size={18} className="text-emerald-400" />
                <span>Contact Channels</span>
              </h3>

              {/* Email Card */}
              <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-850 text-emerald-400 rounded-lg">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-550 uppercase">Email</span>
                    <a href={`mailto:${BIO_DATA.email}`} className="text-xs sm:text-sm text-zinc-250 font-medium hover:text-emerald-400 transition-colors block leading-tight mt-0.5">
                      {BIO_DATA.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-850 text-emerald-400 rounded-lg">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-550 uppercase">Phone</span>
                    <a href={`tel:${BIO_DATA.phone.replace(/\s/g, "")}`} className="text-xs sm:text-sm text-zinc-250 font-medium hover:text-emerald-400 transition-colors block leading-tight mt-0.5">
                      {BIO_DATA.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyPhone}
                  className="p-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white rounded-lg transition-all cursor-pointer"
                  title="Copy phone to clipboard"
                >
                  {copiedPhone ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-xl flex items-center gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-850 text-emerald-400 rounded-lg">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-550 uppercase">Location</span>
                  <span className="text-xs sm:text-sm text-zinc-250 font-medium block leading-tight mt-0.5">
                    {BIO_DATA.location}
                  </span>
                </div>
              </div>

            </div>

            {/* Professional Profiles */}
            <div className="bg-zinc-900/20 border border-zinc-850 p-5 rounded-xl space-y-3">
              <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest font-semibold">Verified Online Profiles Native</h4>
              
              <div className="flex gap-2">
                <a
                  href={BIO_DATA.linkedin}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex-1 px-4 py-2.5 bg-zinc-900 hover:bg-emerald-950/20 border border-zinc-800 hover:border-emerald-500/20 text-zinc-200 hover:text-emerald-400 text-xs font-mono rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Linkedin size={14} />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={BIO_DATA.githubUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex-1 px-4 py-2.5 bg-zinc-900 hover:bg-emerald-950/20 border border-zinc-800 hover:border-emerald-500/20 text-zinc-200 hover:text-emerald-400 text-xs font-mono rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Github size={14} />
                  <span>GitHub Catalog</span>
                </a>
              </div>
            </div>

          </div>


          {/* Right Inquiry Form Card — lg:span-7 */}
          <div className="lg:col-span-7">
            
            <div className="bg-zinc-900/30 border border-zinc-850 p-6 sm:p-8 rounded-2xl space-y-6 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-zinc-100 font-sans border-b border-zinc-850 pb-3 flex items-center gap-2">
                <Send size={16} className="text-emerald-400" />
                <span>Submit Direct Message Inquiry</span>
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Your Full Name <span className="text-emerald-500">*</span></label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 focus:border-emerald-500/50 rounded-lg text-xs sm:text-sm text-white placeholder-zinc-650 outline-none transition-all font-sans"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-400">Email Address <span className="text-emerald-500">*</span></label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 focus:border-emerald-500/50 rounded-lg text-xs sm:text-sm text-white placeholder-zinc-650 outline-none transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">Message Subject</label>
                  <input
                    type="text"
                    placeholder="Interview Invitation / Potential Role Proposal"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-850 focus:border-emerald-500/50 rounded-lg text-xs sm:text-sm text-white placeholder-zinc-650 outline-none transition-all font-sans"
                  />
                </div>

                {/* Message body */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-400">Your Inquiry Message <span className="text-emerald-500">*</span></label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Hi Yousef, we'd love to examine your availability for a junior front-end position..."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-850 focus:border-emerald-500/50 rounded-lg text-xs sm:text-sm text-white placeholder-zinc-650 outline-none transition-all font-sans resize-y leading-relaxed"
                  />
                </div>

                {/* Submit trigger button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className={`w-full py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer select-none ${
                    isSuccess 
                      ? "bg-emerald-950/45 border border-emerald-500/40 text-emerald-400" 
                      : isSubmitting 
                        ? "bg-zinc-800 text-zinc-550 border border-zinc-800" 
                        : "bg-emerald-500 hover:bg-emerald-450 text-black shadow-md shadow-emerald-500/5 hover:shadow-emerald-500/15 font-bold"
                  }`}
                >
                  {isSuccess ? (
                    <>
                      <Check size={16} strokeWidth={2.5} />
                      <span>Message Dispatched Successfully!</span>
                    </>
                  ) : isSubmitting ? (
                    <span>Dispatching Connection Request...</span>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Deliver Professional Message</span>
                    </>
                  )}
                </button>

              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
