import React, { useState } from 'react';
import { Mail, Copy, Check, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons';
import { siteConfig } from '../config/siteConfig';

export default function Contact() {
  const { links, profile } = siteConfig;
  const [copied, setCopied] = useState(false);

  const copyEmailToClipboard = () => {
    if (links.email) {
      navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer id="contact" className="relative pt-32 pb-16 overflow-hidden bg-slate-950/20 border-t border-slate-900">
      {/* Decorative Glow Blob */}
      <div className="absolute top-1/2 left-1/2 w-[35vw] h-[35vw] glow-bg-blue rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Contact Section */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Let's Build Something Together
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full" />
          <p className="text-slate-400 mt-6 text-sm sm:text-lg leading-relaxed font-sans">
            I'm currently seeking internships and full-time opportunities for 2027. If you have an ML classification task, an LLM evaluation problem, or simply want to chat code, feel free to reach out!
          </p>

          {/* Email Card / Action Box */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl border border-slate-800 bg-slate-900/10 max-w-xl mx-auto flex flex-col items-center justify-between gap-5 shadow-sm">
            <span className="text-xs uppercase tracking-wider text-indigo-400 font-mono font-bold">Direct Communication</span>
            
            <button 
              onClick={copyEmailToClipboard}
              className="group flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-350 hover:text-white transition-all w-full cursor-pointer font-mono text-sm sm:text-base break-all select-all relative overflow-hidden"
              title="Click to copy email address"
            >
              <Mail size={16} className="text-indigo-400 flex-shrink-0" />
              <span>{links.email}</span>
              <div className="ml-2 p-1.5 rounded-lg bg-slate-900 text-slate-400 group-hover:text-white transition-colors border border-slate-850">
                {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
              </div>
            </button>

            {/* Email Composer CTA */}
            {links.email && (
              <a
                href={`mailto:${links.email}`}
                className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-500/10 border border-blue-500/20"
              >
                <Send size={14} />
                <span>Compose Message</span>
              </a>
            )}
          </div>

          {/* Social icons row */}
          <div className="flex items-center justify-center gap-4 mt-12">
            {links.linkedin && links.linkedin !== '#' && links.linkedin !== '' && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-805 transition-all cursor-pointer shadow-md"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
            )}
            {links.github && links.github !== '#' && links.github !== '' && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-805 transition-all cursor-pointer shadow-md"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
            )}
            {links.leetcode && links.leetcode !== '#' && links.leetcode !== '' && (
              <a
                href={links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-805 transition-all cursor-pointer shadow-md"
                aria-label="LeetCode Profile"
              >
                <LeetcodeIcon size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Footer Info & Copyright */}
        <div className="mt-24 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left text-xs sm:text-sm text-slate-500">
          <div>
            <p className="font-bold text-slate-350">© 2026 {profile.name}</p>
            <p className="text-slate-550 mt-1 font-mono text-[11px]">{profile.rolePositioning}</p>
          </div>
          
          {/* Navigation links quick footer copy */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-450 font-medium">
            <a href="#home" className="hover:text-slate-300 transition-colors">Home</a>
            <a href="#about" className="hover:text-slate-300 transition-colors">About</a>
            <a href="#projects" className="hover:text-slate-300 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-slate-300 transition-colors">Skills</a>
          </div>

          <div className="text-slate-550 font-mono text-[10px] tracking-wide">
            React, Vite & Tailwind v4
          </div>
        </div>

      </div>
    </footer>
  );
}
