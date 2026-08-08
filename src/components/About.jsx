import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Brain, Code, Cpu } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function About() {
  const { profile } = siteConfig;

  // Split description text by paragraphs
  const paragraphs = profile.aboutBio.split('\n\n');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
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

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            About Me
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Biography Columns */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-8"
          >
            <motion.h3 
              variants={itemVariants} 
              className="text-2xl font-bold text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-sans"
            >
              Academic Background & Core Interests
            </motion.h3>

            <div className="space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg font-sans">
              {paragraphs.map((p, i) => (
                <motion.p key={i} variants={itemVariants}>
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Quick Education Details */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/10 flex items-start gap-4 hover:border-slate-700 transition-colors">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 mt-0.5 flex-shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Degree</h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">{profile.education.degree}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{profile.education.university} • Class of {profile.education.graduation}</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/10 flex items-start gap-4 hover:border-slate-700 transition-colors">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 mt-0.5 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Location</h4>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">{profile.location}</p>
                  <p className="text-[11px] text-slate-500 mt-1">Open to relocation & remote work</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Key Focal Areas (Cards) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-slate-200 mb-4 px-1 font-sans">Areas of Focus</h3>
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/15 flex gap-4 hover:border-purple-500/20 transition-all hover:bg-slate-900/20 shadow-sm"
            >
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 h-fit flex-shrink-0">
                <Brain size={22} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white font-sans">AI & Machine Learning</h4>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Building deep learning, predictive models, classification systems, and regression analyses using Scikit-learn and TensorFlow.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/15 flex gap-4 hover:border-blue-500/20 transition-all hover:bg-slate-900/20 shadow-sm"
            >
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 h-fit flex-shrink-0">
                <Cpu size={22} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white font-sans">LLM Apps & Evaluation</h4>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Developing applications around large language models, structured prompt engineering, and building automated evaluation pipelines.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/15 flex gap-4 hover:border-indigo-500/20 transition-all hover:bg-slate-900/20 shadow-sm"
            >
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 h-fit flex-shrink-0">
                <Code size={22} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white font-sans">Full-Stack Solutions</h4>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Creating responsive UIs with React/Vite paired with robust backend APIs built using FastAPI and Spring Boot.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
