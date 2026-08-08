import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Briefcase, Layers } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = siteConfig.projects;

  // Separate featured project from the rest
  const featuredProject = projects.find(p => p.isFeatured);
  const regularProjects = projects.filter(p => !p.isFeatured);

  return (
    <section id="projects" className="py-32 relative bg-slate-900/10">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/3 right-0 w-[40vw] h-[40vw] glow-bg-purple rounded-full pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-wider mb-2">
            <Briefcase size={14} />
            <span>My Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-sans">
            Selected Projects
          </h2>
          <div className="h-1.5 w-12 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-400 mt-6 text-sm sm:text-base leading-relaxed">
            Explore a collection of Machine Learning frameworks, data pipelines, and responsive full-stack applications.
          </p>
        </div>

        {/* Featured Project Row */}
        {featuredProject && (
          <div className="mb-20">
            <h3 className="text-xs uppercase tracking-widest text-indigo-400 font-mono font-bold mb-6 flex items-center gap-2 px-1">
              <Layers size={14} />
              <span>Featured System</span>
            </h3>
            
            <div className="w-full">
              <ProjectCard 
                project={featuredProject} 
                onViewDetails={setSelectedProject} 
              />
            </div>
          </div>
        )}

        {/* Regular Projects Grid */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-slate-500 font-mono font-bold mb-8 px-1">
            Other Deployments
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {regularProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onViewDetails={setSelectedProject} 
              />
            ))}
          </div>
        </div>

      </div>

      {/* Modal View */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}
