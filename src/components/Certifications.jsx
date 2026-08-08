import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Database, FileCode2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Certifications() {
  const certifications = siteConfig.certifications;

  const getCertIcon = (provider) => {
    const provLower = provider.toLowerCase();
    if (provLower.includes('cisco')) return <ShieldCheck className="text-emerald-400" size={24} />;
    if (provLower.includes('mongodb')) return <Database className="text-green-400" size={24} />;
    if (provLower.includes('infosys')) return <FileCode2 className="text-orange-400" size={24} />;
    return <Award className="text-blue-400" size={24} />; // Default
  };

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
      transition: { type: 'spring', stiffness: 90, damping: 15 }
    }
  };

  return (
    <section id="certifications" className="py-32 relative bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Certifications
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 mt-6 text-sm sm:text-base leading-relaxed">
            Professional credentials and training courses completed during my academic timeline.
          </p>
        </div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-slate-800 bg-slate-900/10 hover:border-slate-700 hover:bg-slate-900/15 flex flex-col items-center text-center justify-between h-full group transition-all shadow-sm"
            >
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850 group-hover:bg-slate-900 transition-colors mb-5 flex-shrink-0">
                {getCertIcon(cert.provider)}
              </div>
              
              <div className="flex-grow flex flex-col justify-center">
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-blue-400 transition-colors font-sans">
                  {cert.name}
                </h3>
                <p className="text-sm font-semibold text-indigo-400 mt-2 font-mono">
                  {cert.provider}
                </p>
              </div>

              <div className="text-[10px] font-mono text-slate-500 mt-6 uppercase tracking-wider">
                Completed
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
