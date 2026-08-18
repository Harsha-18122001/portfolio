import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Process() {
  const { processSteps } = portfolioData;

  return (
    <section id="process" className="bg-sand py-20 lg:py-28 border-b grid-border-b">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="mb-14">
          <div className="font-mono-code text-xs tracking-widest text-slate-500 uppercase mb-3">
            HOW I WORK / THE LOOP
          </div>
        </div>

        {/* 5 Step Pipeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border grid-border-t">
          {processSteps.map((stepItem, index) => (
            <div
              key={stepItem.step}
              className={`p-6 sm:p-8 space-y-4 border-b sm:border-b-0 lg:border-r grid-border-b lg:grid-border-r ${
                index === processSteps.length - 1 ? 'border-r-0' : ''
              } bg-sand-light/50 hover:bg-white transition-colors duration-200`}
            >
              {/* Step Number */}
              <div className="font-mono-code text-xs text-rust font-bold">
                {stepItem.step}
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-serif text-slate-950">
                {stepItem.title}
              </h3>

              {/* Description */}
              <p className="font-mono-code text-xs text-slate-600 leading-relaxed">
                {stepItem.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
