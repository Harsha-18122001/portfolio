import React, { useEffect } from 'react';
import { X, Play, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn">
      {/* Backdrop Click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-3xl bg-sand h-full overflow-y-auto z-10 shadow-2xl border-l grid-border-l flex flex-col justify-between p-6 sm:p-12">
        
        {/* Header */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b grid-border-b pb-6">
            <div className="font-mono-code text-xs text-rust font-bold tracking-widest uppercase">
              {project.fieldNote} / CASE STUDY
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 bg-sand-light rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-4">
            <div className="font-mono-code text-xs text-slate-500">
              {project.category} · {project.number}
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif text-slate-950 font-semibold">
              {project.title}
            </h2>
            <p className="text-lg text-rust font-serif italic">
              {caseStudy.subtitle}
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-video overflow-hidden border grid-border-t">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overview */}
          <div className="space-y-4 pt-4">
            <h3 className="font-mono-code text-xs tracking-wider uppercase text-slate-500 font-bold">
              01 / Overview
            </h3>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t grid-border-t">
            <div className="space-y-2">
              <h4 className="font-mono-code text-xs uppercase text-slate-500 font-bold">
                Design Challenge
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-mono-code text-xs uppercase text-rust font-bold">
                Technical Solution
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          </div>

          {/* System Architecture */}
          <div className="space-y-4 pt-4 border-t grid-border-t">
            <h3 className="font-mono-code text-xs tracking-wider uppercase text-slate-500 font-bold">
              02 / Architecture & Implementation
            </h3>
            <ul className="space-y-2.5 font-mono-code text-xs text-slate-800">
              {caseStudy.architecture.map((item, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-rust">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Playtest Results */}
          <div className="space-y-4 pt-4 border-t grid-border-t">
            <h3 className="font-mono-code text-xs tracking-wider uppercase text-slate-500 font-bold">
              03 / Playtest & Telemetry Data
            </h3>
            <div className="space-y-2 bg-sand-light p-4 border grid-border-t">
              {caseStudy.results.map((res, index) => (
                <div key={index} className="flex items-center space-x-2 font-mono-code text-xs text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-rust flex-shrink-0" />
                  <span>{res}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="pt-8 border-t grid-border-t mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={() => alert(`Launching playable build for ${project.title}...`)}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-rust text-white font-mono-code text-xs px-6 py-3 hover:bg-rust-hover transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Play interactive build</span>
          </button>

          <button
            onClick={onClose}
            className="font-mono-code text-xs text-slate-600 hover:text-slate-900 transition-colors"
          >
            Close case study
          </button>
        </div>

      </div>
    </div>
  );
}
