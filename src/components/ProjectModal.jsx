import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Play, CheckCircle2, Server, Layout, Settings, BrainCircuit, Users, Bot, Zap, ArrowDown } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import ProjectGallery from './ProjectGallery';

export default function ProjectModal({ project, onClose }) {
  // Add ESC key listener to close modal
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent background scrolling while modal is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const {
    name,
    date,
    technologies,
    description,
    features,
    architecture,
    screenshots,
    githubUrl,
    liveDemoUrl,
    isFeatured
  } = project;

  // Map step names to representative icons for the pipeline flowchart
  const getStepIcon = (stepName) => {
    const nameLower = stepName.toLowerCase();
    if (nameLower.includes('frontend') || nameLower.includes('react')) return <Layout size={18} className="text-blue-400" />;
    if (nameLower.includes('backend') || nameLower.includes('fastapi')) return <Server size={18} className="text-green-400" />;
    if (nameLower.includes('ml models') || nameLower.includes('classification')) return <BrainCircuit size={18} className="text-purple-400" />;
    if (nameLower.includes('k-means') || nameLower.includes('forest') || nameLower.includes('xgboost')) return <Settings size={18} className="text-indigo-400" />;
    if (nameLower.includes('at-risk') || nameLower.includes('customer')) return <Users size={18} className="text-rose-400" />;
    if (nameLower.includes('llama') || nameLower.includes('groq')) return <Bot size={18} className="text-orange-400" />;
    if (nameLower.includes('strategy') || nameLower.includes('retention')) return <Zap size={18} className="text-amber-400" />;
    return <CheckCircle2 size={18} className="text-slate-400" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        transition={{ type: "spring", duration: 0.35 }}
        className="relative bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Sticky Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-850 transition-colors cursor-pointer z-20"
          aria-label="Close details modal"
        >
          <X size={18} />
        </button>

        {/* Modal Content */}
        <div className="p-5 sm:p-8 lg:p-10">
          
          {/* Top Meta Tag */}
          <div className="flex items-center gap-3 mb-3 mt-2 sm:mt-0">
            <span className="text-xs font-mono text-slate-500">{date}</span>
            {isFeatured && (
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                Featured System
              </span>
            )}
          </div>

          {/* Title */}
          <h2 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-white mb-5 pr-10 leading-tight font-sans">
            {name}
          </h2>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="text-xs font-semibold font-mono px-2.5 py-1.5 rounded-lg bg-slate-900 text-slate-350 border border-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Grid Layout: Description & Features */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-6">
            
            {/* Left side: Description */}
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2 font-mono">
                Project Overview
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-sans">
                {description}
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 pt-6">
                {githubUrl && githubUrl !== '#' && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm flex items-center gap-2 border border-slate-800 hover:border-slate-750 transition-colors"
                  >
                    <GithubIcon size={16} />
                    <span>View Repository</span>
                  </a>
                )}
                {liveDemoUrl && liveDemoUrl !== '' && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/10"
                  >
                    <Play size={12} fill="white" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right side: Key Features Checklist */}
            <div className="md:col-span-5 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-850 pb-2 font-mono">
                Key Features
              </h3>
              <ul className="space-y-3.5">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-350 font-sans">
                    <CheckCircle2 size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Custom Pipeline Architecture Block (Featured Project Only) */}
          {isFeatured && architecture && (
            <div className="mt-8 border-t border-slate-850 pt-8">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2 font-mono">
                <BrainCircuit size={18} className="text-indigo-400" />
                <span>Project Pipeline Architecture</span>
              </h3>

              {/* Interactive block layout for pipeline flow */}
              <div className="flex flex-col items-center w-full px-1">
                {architecture.map((item, idx) => (
                  <React.Fragment key={idx}>
                    {/* Architecture Node */}
                    <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/10 p-4 flex items-center gap-4 relative group hover:border-indigo-500/20 transition-colors">
                      <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center font-mono font-bold text-xs text-slate-500 group-hover:bg-slate-900 transition-colors">
                        0{idx + 1}
                      </div>
                      
                      <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-850 flex-shrink-0">
                        {getStepIcon(item.step)}
                      </div>

                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-white text-sm sm:text-base truncate">{item.step}</h4>
                        <p className="text-xs text-slate-400 mt-0.5 leading-snug">{item.desc}</p>
                      </div>
                    </div>

                    {/* Connecting Arrow */}
                    {idx < architecture.length - 1 && (
                      <div className="py-2.5 flex items-center justify-center text-slate-700">
                        <ArrowDown size={18} className="text-indigo-500/40" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Screenshots Gallery Section */}
          <ProjectGallery screenshots={screenshots} projectName={name} />

        </div>
      </motion.div>
    </div>
  );
}
