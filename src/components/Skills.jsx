import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import { Code, Brain, Server, Monitor, Database, Terminal, Check } from 'lucide-react';

export default function Skills() {
  const skills = siteConfig.skills;

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming':
        return <Code size={18} className="text-blue-400" />;
      case 'AI / Machine Learning':
        return <Brain size={18} className="text-purple-400" />;
      case 'Backend':
        return <Server size={18} className="text-emerald-400" />;
      case 'Frontend':
        return <Monitor size={18} className="text-pink-400" />;
      case 'Databases':
        return <Database size={18} className="text-cyan-400" />;
      case 'Developer Tools':
        return <Terminal size={18} className="text-amber-400" />;
      default:
        return <Check size={18} className="text-indigo-400" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 90, damping: 15 }
    }
  };

  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-slate-950/20">
      <div className="absolute top-1/2 left-0 w-[30vw] h-[30vw] glow-bg-blue rounded-full pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Skills & Expertise
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 mt-6 text-sm sm:text-base leading-relaxed">
            Technical competencies and tools I leverage to construct analytical systems and full-stack software.
          </p>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/10 hover:border-slate-700 hover:bg-slate-900/15 transition-all flex flex-col h-full shadow-sm"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-850">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-850 flex-shrink-0">
                  {getCategoryIcon(skillGroup.category)}
                </div>
                <h3 className="text-lg font-bold text-white font-sans">
                  {skillGroup.category}
                </h3>
              </div>

              {/* Skills list tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {skillGroup.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs sm:text-sm px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-indigo-950/20 text-slate-300 hover:text-white border border-slate-850 hover:border-indigo-500/20 transition-all font-sans select-none cursor-default font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
