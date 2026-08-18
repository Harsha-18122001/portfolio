import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Toolkit() {
  const { toolkit } = portfolioData;

  return (
    <section className="bg-sage text-slate-900 py-20 lg:py-28 border-b grid-border-b">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b grid-border-b pb-10 mb-16 gap-6">
          <div>
            <div className="font-mono-code text-xs tracking-widest text-slate-600 uppercase mb-3">
              THE TOOLKIT
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-950 tracking-tight">
              Good games are{' '}
              <span className="italic text-rust font-normal">
                team sports.
              </span>
            </h2>
          </div>

          <p className="font-mono-code text-sm text-slate-700 max-w-sm leading-relaxed">
            Tools are useful. Knowing when to put them down is a skill too.
          </p>
        </div>

        {/* 3 Skill Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border grid-border-t bg-sage-dark/20 p-6 lg:p-8">
          {toolkit.map((column) => (
            <div key={column.id} className="space-y-6">
              {/* Header Number */}
              <div className="font-mono-code text-xs text-rust font-bold">
                {column.id}
              </div>

              {/* Title */}
              <h3 className="text-3xl font-serif text-slate-950">
                {column.category}
              </h3>

              {/* Skills List */}
              <div className="space-y-3 pt-2">
                {column.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b grid-border-b pb-2 font-mono-code text-xs text-slate-800 hover:text-rust transition-colors group cursor-default"
                  >
                    <span>{skill}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-rust transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
