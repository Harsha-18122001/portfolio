import React from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function SelectedWork({ onSelectProject }) {
  const { projects } = portfolioData;

  return (
    <section id="work" className="bg-dark-slate text-white py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b dark-grid-border-b pb-10 mb-16 gap-6">
          <div>
            <div className="font-mono-code text-xs tracking-widest text-slate-400 uppercase mb-3">
              SELECTED WORK / 03
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white tracking-tight">
              Proof over promises.
            </h2>
          </div>

          <p className="font-mono-code text-sm text-slate-400 max-w-sm leading-relaxed">
            Every project is a question I chased until it became playable.
          </p>
        </div>

        {/* Staggered Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Card 001: Mosslight (Left Column - Spans 7 cols) */}
          <div className="lg:col-span-7 group">
            <div className="bg-dark-card border dark-grid-border-b rounded-none overflow-hidden transition-all duration-300 hover:border-rust/50">
              
              {/* Card Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                {/* Field Note Tag */}
                <div className="absolute top-4 left-4 z-10 bg-sand/90 backdrop-blur-sm text-slate-900 text-[11px] font-mono-code px-3 py-1 tracking-wider uppercase">
                  {projects[0].fieldNote}
                </div>

                {/* Project Image */}
                <img
                  src={projects[0].image}
                  alt={projects[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Playable Badge Button */}
                {projects[0].isPlayable && (
                  <button
                    onClick={() => onSelectProject(projects[0])}
                    className="absolute bottom-6 right-6 z-10 bg-rust text-white text-xs font-mono-code flex items-center space-x-2 px-4 py-2.5 rounded-full shadow-lg hover:bg-rust-hover hover:scale-105 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Playable</span>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="p-8 bg-sand text-slate-900 space-y-6">
                <div className="flex items-center justify-between font-mono-code text-xs text-rust font-semibold tracking-wider">
                  <span>{projects[0].category}</span>
                  <span>{projects[0].number}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-serif text-slate-950">
                  {projects[0].title}
                </h3>

                <p className="text-slate-700 text-sm sm:text-base font-sans leading-relaxed">
                  {projects[0].description}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t grid-border-t font-mono-code text-xs">
                  <div>
                    <span className="text-slate-500 block mb-1">Role</span>
                    <span className="text-slate-900">{projects[0].role}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Tools</span>
                    <span className="text-slate-900">{projects[0].tools.join(' · ')}</span>
                  </div>
                </div>

                {/* Highlight Metric & Action */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t grid-border-t gap-4">
                  <span className="font-mono-code text-xs text-rust">
                    {projects[0].metric}
                  </span>

                  <button
                    onClick={() => onSelectProject(projects[0])}
                    className="inline-flex items-center space-x-1.5 font-mono-code text-xs font-bold text-slate-900 hover:text-rust border-b border-slate-900 hover:border-rust pb-0.5 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Neon Courier & Tiny Gods (Spans 5 cols) */}
          <div className="lg:col-span-5 space-y-12 lg:space-y-16">
            
            {/* Card 002: Neon Courier */}
            <div className="group bg-dark-card border dark-grid-border-b rounded-none overflow-hidden transition-all duration-300 hover:border-rust/50">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <div className="absolute top-4 left-4 z-10 bg-sand/90 backdrop-blur-sm text-slate-900 text-[11px] font-mono-code px-3 py-1 tracking-wider uppercase">
                  {projects[1].fieldNote}
                </div>
                <img
                  src={projects[1].image}
                  alt={projects[1].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {projects[1].isPlayable && (
                  <button
                    onClick={() => onSelectProject(projects[1])}
                    className="absolute bottom-6 right-6 z-10 bg-rust text-white text-xs font-mono-code flex items-center space-x-2 px-4 py-2.5 rounded-full shadow-lg hover:bg-rust-hover hover:scale-105 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Playable</span>
                  </button>
                )}
              </div>

              <div className="p-8 bg-sand text-slate-900 space-y-6">
                <div className="flex items-center justify-between font-mono-code text-xs text-rust font-semibold tracking-wider">
                  <span>{projects[1].category}</span>
                  <span>{projects[1].number}</span>
                </div>

                <h3 className="text-3xl font-serif text-slate-950">
                  {projects[1].title}
                </h3>

                <p className="text-slate-700 text-sm font-sans leading-relaxed">
                  {projects[1].description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t grid-border-t font-mono-code text-xs">
                  <div>
                    <span className="text-slate-500 block mb-1">Role</span>
                    <span className="text-slate-900">{projects[1].role}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Tools</span>
                    <span className="text-slate-900">{projects[1].tools.join(' · ')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t grid-border-t gap-4">
                  <span className="font-mono-code text-xs text-rust">
                    {projects[1].metric}
                  </span>

                  <button
                    onClick={() => onSelectProject(projects[1])}
                    className="inline-flex items-center space-x-1.5 font-mono-code text-xs font-bold text-slate-900 hover:text-rust border-b border-slate-900 hover:border-rust pb-0.5 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 003: Tiny Gods */}
            <div className="group bg-dark-card border dark-grid-border-b rounded-none overflow-hidden transition-all duration-300 hover:border-rust/50">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <div className="absolute top-4 left-4 z-10 bg-sand/90 backdrop-blur-sm text-slate-900 text-[11px] font-mono-code px-3 py-1 tracking-wider uppercase">
                  {projects[2].fieldNote}
                </div>
                <img
                  src={projects[2].image}
                  alt={projects[2].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {projects[2].isPlayable && (
                  <button
                    onClick={() => onSelectProject(projects[2])}
                    className="absolute bottom-6 right-6 z-10 bg-rust text-white text-xs font-mono-code flex items-center space-x-2 px-4 py-2.5 rounded-full shadow-lg hover:bg-rust-hover hover:scale-105 transition-all cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Playable</span>
                  </button>
                )}
              </div>

              <div className="p-8 bg-sand text-slate-900 space-y-6">
                <div className="flex items-center justify-between font-mono-code text-xs text-rust font-semibold tracking-wider">
                  <span>{projects[2].category}</span>
                  <span>{projects[2].number}</span>
                </div>

                <h3 className="text-3xl font-serif text-slate-950">
                  {projects[2].title}
                </h3>

                <p className="text-slate-700 text-sm font-sans leading-relaxed">
                  {projects[2].description}
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t grid-border-t font-mono-code text-xs">
                  <div>
                    <span className="text-slate-500 block mb-1">Role</span>
                    <span className="text-slate-900">{projects[2].role}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block mb-1">Tools</span>
                    <span className="text-slate-900">{projects[2].tools.join(' · ')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t grid-border-t gap-4">
                  <span className="font-mono-code text-xs text-rust">
                    {projects[2].metric}
                  </span>

                  <button
                    onClick={() => onSelectProject(projects[2])}
                    className="inline-flex items-center space-x-1.5 font-mono-code text-xs font-bold text-slate-900 hover:text-rust border-b border-slate-900 hover:border-rust pb-0.5 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
