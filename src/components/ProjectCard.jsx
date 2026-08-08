import React from 'react';
import { ArrowRight, Play, Eye, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { motion } from 'framer-motion';

export default function ProjectCard({ project, onViewDetails }) {
  const {
    name,
    date,
    technologies,
    description,
    features,
    isFeatured,
    isInProgress,
    githubUrl,
    liveDemoUrl
  } = project;

  // Premium Split Layout for Featured Project
  if (isFeatured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ type: "spring", stiffness: 85, damping: 15 }}
        className="relative rounded-2xl border border-indigo-500/20 bg-slate-900/10 overflow-hidden shadow-xl shadow-indigo-500/[0.01]"
      >
        {/* Accent Top Strip */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
        
        <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Info & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Meta information and badges */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs text-slate-500 font-mono font-medium">{date}</span>
                <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  Featured System
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 tracking-tight leading-tight font-sans">
                {name}
              </h3>

              {/* Description */}
              <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Quick Highlights list (replaces empty spaces with valuable previews) */}
            <div className="space-y-3 mt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">Key Highlights</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                {features.slice(0, 4).map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-350">
                    <CheckCircle2 size={14} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Tech tags and CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 lg:pl-8 pt-6 lg:pt-0">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-4">Technologies utilized</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold font-mono px-3 py-1.5 rounded-lg bg-slate-950 text-slate-300 border border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between gap-4 pt-5 border-t border-slate-800/80">
              <button
                onClick={() => onViewDetails(project)}
                className="text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-all cursor-pointer bg-transparent py-2 border-0 group"
              >
                <Eye size={15} />
                <span>View Details & Flow</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2">
                {githubUrl && githubUrl !== '#' && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-750 transition-colors"
                    title="View GitHub Repository"
                    aria-label={`View code for ${name}`}
                  >
                    <GithubIcon size={16} />
                  </a>
                )}
                {liveDemoUrl && liveDemoUrl !== '' && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Open Live Demonstration"
                    aria-label={`Open live demo for ${name}`}
                  >
                    <Play size={12} fill="white" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </motion.div>
    );
  }

  // Regular Project Card Layout (Vertical Grid)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 85, damping: 15 }}
      className="relative rounded-2xl border border-slate-800 bg-slate-900/10 overflow-hidden h-full flex flex-col justify-between hover:border-slate-700 transition-colors shadow-sm"
    >
      {/* Content */}
      <div className="p-6 sm:p-8 flex-grow">
        {/* Meta Info */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <span className="text-xs text-slate-500 font-mono font-medium">{date}</span>
          
          {/* Status Badges */}
          {isInProgress && (
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse">
              In Progress
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight font-sans">
          {name}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
          {description}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] sm:text-[11px] font-semibold font-mono px-2.5 py-1 rounded-lg bg-slate-950 text-slate-350 border border-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer / Buttons bar */}
      <div className="px-6 pb-6 pt-3 sm:px-8 sm:pb-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80">
        
        {/* View Details */}
        <button
          onClick={() => onViewDetails(project)}
          className="text-xs sm:text-sm font-semibold text-slate-450 hover:text-slate-300 flex items-center gap-1.5 transition-all cursor-pointer bg-transparent py-2 border-0 group"
        >
          <Eye size={15} />
          <span>View Details</span>
          <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {githubUrl && githubUrl !== '#' && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-750 transition-colors"
              title="View GitHub Repository"
              aria-label={`View code for ${name}`}
            >
              <GithubIcon size={16} />
            </a>
          )}
          {liveDemoUrl && liveDemoUrl !== '' && (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Open Live Demonstration"
              aria-label={`Open live demo for ${name}`}
            >
              <Play size={12} fill="white" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
