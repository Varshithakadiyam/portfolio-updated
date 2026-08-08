import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code2, Rocket, Stars } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Achievements() {
  const achievements = siteConfig.achievements;

  const getAchievementIcon = (index) => {
    switch (index) {
      case 0:
        return <Code2 className="text-purple-400" size={28} />;
      case 1:
        return <Rocket className="text-blue-400" size={28} />;
      case 2:
        return <Trophy className="text-amber-400" size={28} />;
      default:
        return <Stars className="text-indigo-400" size={28} />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
    <section id="achievements" className="py-32 relative overflow-hidden bg-slate-950/20">
      {/* Decorative Glow Blob */}
      <div className="absolute bottom-0 right-0 w-[25vw] h-[25vw] glow-bg-purple rounded-full pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Key Achievements
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 mt-6 text-sm sm:text-base leading-relaxed">
            Milestones and interactive technical targets achieved during my studies and building phases.
          </p>
        </div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-8 rounded-2xl border border-slate-800 bg-slate-900/10 hover:border-slate-700 hover:bg-slate-900/15 flex flex-col items-center text-center group h-full justify-between shadow-sm transition-all"
            >
              {/* Icon Container */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 group-hover:bg-slate-900 transition-colors mb-6 flex-shrink-0">
                {getAchievementIcon(index)}
              </div>

              {/* Title & Description */}
              <div className="flex-grow flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors leading-tight font-sans">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              {/* Decorative small element */}
              <div className="w-6 h-1 rounded bg-slate-850 group-hover:bg-purple-500 transition-colors mt-6 mx-auto" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
