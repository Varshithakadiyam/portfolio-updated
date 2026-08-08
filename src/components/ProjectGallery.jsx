import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, Image as ImageIcon, ArrowLeft, ArrowRight, Info } from 'lucide-react';

export default function ProjectGallery({ screenshots, projectName }) {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

  if (!screenshots) return null;

  // Flatten screenshots into a single list of objects to render and navigate in the Lightbox
  const galleryItems = [];

  const addGalleryItem = (url, type, label) => {
    if (url) {
      galleryItems.push({
        url,
        type,
        label,
        id: `${type}-${url}`
      });
    }
  };

  addGalleryItem(screenshots.main, 'main', 'Main Showcase');
  addGalleryItem(screenshots.ui, 'ui', 'User Interface');
  addGalleryItem(screenshots.architecture, 'architecture', 'Architecture Diagram');
  addGalleryItem(screenshots.results, 'results', 'Performance & Results');

  if (Array.isArray(screenshots.additional)) {
    screenshots.additional.forEach((url, index) => {
      addGalleryItem(url, `additional-${index}`, `Additional View #${index + 1}`);
    });
  }

  if (galleryItems.length === 0) return null;

  const handleImageError = (id) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  const openLightbox = (index) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const navigateLightbox = (direction) => {
    if (activeImageIndex === null) return;
    let nextIndex = activeImageIndex + direction;
    if (nextIndex < 0) nextIndex = galleryItems.length - 1;
    if (nextIndex >= galleryItems.length) nextIndex = 0;
    setActiveImageIndex(nextIndex);
  };

  // Renders a beautiful SVG vector placeholder when an image is missing
  const renderPlaceholder = (label, heightClass = "h-48") => {
    return (
      <div className={`w-full ${heightClass} bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center select-none`}>
        <div className="p-3 rounded-full bg-slate-950 text-slate-500 mb-3 border border-slate-850">
          <ImageIcon size={22} className="text-indigo-500/80" />
        </div>
        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-[10px] text-slate-500 mt-1">Placeholder (drop image into public folder)</span>
      </div>
    );
  };

  return (
    <div className="mt-8 border-t border-slate-850 pt-8">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2 font-mono">
        <ImageIcon size={18} className="text-indigo-400" />
        <span>Project Gallery & Screenshots</span>
      </h3>

      {/* Grid Layout of Gallery previews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {galleryItems.map((item, idx) => {
          const isError = imageErrors[item.id];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => openLightbox(idx)}
              className="relative group rounded-xl overflow-hidden cursor-pointer shadow-sm border border-slate-850 hover:border-indigo-500/20 transition-all flex flex-col justify-between bg-slate-900/10"
            >
              <div className="relative overflow-hidden aspect-video flex items-center justify-center bg-slate-950">
                {isError ? (
                  renderPlaceholder(item.label, "h-full w-full")
                ) : (
                  <>
                    <img
                      src={item.url}
                      alt={`${projectName} - ${item.label}`}
                      loading="lazy"
                      onError={() => handleImageError(item.id)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-2.5 rounded-full bg-indigo-600 text-white shadow-lg">
                        <Eye size={18} />
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="p-3 bg-slate-900/40 border-t border-slate-850 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-350">{item.label}</span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{item.type.split('-')[0]}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-black/95 backdrop-blur-md"
            />

            {/* Lightbox container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative max-w-5xl w-full max-h-[80vh] flex items-center justify-center z-10"
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-750 transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={18} />
              </button>

              {/* Navigation Left */}
              <button
                onClick={() => navigateLightbox(-1)}
                className="absolute left-4 p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-750 transition-colors cursor-pointer hover:bg-slate-900"
                aria-label="Previous Image"
              >
                <ArrowLeft size={18} />
              </button>

              {/* Displayed Image */}
              <div className="w-full flex items-center justify-center p-2">
                {imageErrors[galleryItems[activeImageIndex].id] ? (
                  <div className="max-w-md w-full bg-slate-950 p-10 rounded-2xl border border-slate-850 flex flex-col items-center text-center">
                    <ImageIcon size={48} className="text-slate-600 mb-4" />
                    <h4 className="text-lg font-bold text-white mb-2">{galleryItems[activeImageIndex].label}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      This is a placeholder for your screenshot. To show a real image here, please place your image file in the public folder at:
                    </p>
                    <code className="text-xs px-3 py-2 rounded bg-slate-900 border border-slate-800 text-indigo-400 select-all block break-all font-mono">
                      public{galleryItems[activeImageIndex].url}
                    </code>
                  </div>
                ) : (
                  <img
                    src={galleryItems[activeImageIndex].url}
                    alt={galleryItems[activeImageIndex].label}
                    className="max-w-full max-h-[75vh] object-contain rounded-xl border border-slate-850"
                  />
                )}
              </div>

              {/* Navigation Right */}
              <button
                onClick={() => navigateLightbox(1)}
                className="absolute right-4 p-2.5 rounded-xl bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-750 transition-colors cursor-pointer hover:bg-slate-900"
                aria-label="Next Image"
              >
                <ArrowRight size={18} />
              </button>
            </motion.div>

            {/* Bottom Caption bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 z-10 px-6 py-3 rounded-2xl border border-slate-850 bg-slate-900/60 backdrop-blur-md flex items-center gap-4 text-center max-w-md"
            >
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Info size={14} />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white leading-none">{galleryItems[activeImageIndex].label}</h4>
                <p className="text-[10px] text-slate-400 mt-1 font-mono">{activeImageIndex + 1} of {galleryItems.length} • {projectName}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
