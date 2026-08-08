import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  const { profile, links } = siteConfig;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 20 }
    }
  };

  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = projectsSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
      {/* Background Decorative Glow Blobs - Kept extremely subtle */}
      <div className="absolute top-1/4 left-1/3 w-[35vw] h-[35vw] glow-bg-purple rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40" />
      <div className="absolute bottom-1/4 right-1/3 w-[40vw] h-[40vw] glow-bg-blue rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none opacity-40" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Tagline Indicator */}
          <motion.div 
            variants={itemVariants} 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-800 bg-slate-900/40 text-slate-400 text-xs font-semibold uppercase tracking-wider"
          >
            <span>Graduating 2027</span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span>Anurag University</span>
          </motion.div>

          {/* Name Header */}
          <motion.h1 
            variants={itemVariants} 
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-sans"
          >
            <span className="block opacity-90 text-2xl sm:text-3xl font-medium text-slate-400 mb-2">Hello, I'm</span>
            <span className="block bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent pb-1">
              {profile.name}
            </span>
          </motion.h1>

          {/* Subheaders / Roles */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-100 tracking-tight">
              AI/ML & Software Developer
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-bold uppercase tracking-widest font-mono">
              B.Tech CSE (Data Science) Student
            </p>
          </motion.div>

          {/* Description */}
          <motion.p 
            variants={itemVariants} 
            className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-sans"
          >
            "I build AI-powered applications and full-stack solutions using Python, Java, Machine Learning, FastAPI, React, and modern databases."
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
          >
            {/* View Projects */}
            <button
              onClick={handleScrollToProjects}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer border border-blue-500/20"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </button>

            {/* Resume Button */}
            {links.resumeUrl !== '' && (
              <a
                href={links.resumeUrl}
                download
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold flex items-center justify-center gap-2 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
              >
                <FileText size={16} />
                <span>Download Resume</span>
              </a>
            )}

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-2 sm:mt-0 w-full sm:w-auto justify-center">
              {links.github && links.github !== '#' && links.github !== '' && (
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900/50 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700 transition-all cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={18} />
                </a>
              )}
              {links.linkedin && links.linkedin !== '#' && links.linkedin !== '' && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900/50 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700 transition-all cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={18} />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-5 bg-slate-800 rounded-full relative"
        >
          <div className="w-1 h-1.5 bg-blue-500 rounded-full absolute top-1 left-0" />
        </motion.div>
      </div>
    </section>
  );
}
