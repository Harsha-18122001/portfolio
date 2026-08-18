import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Context() {
  const { contextNotes } = portfolioData;

  return (
    <section id="about" className="bg-sand py-20 lg:py-28 grid-border-b">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono-code text-xs tracking-widest text-slate-500 uppercase">
              A LITTLE CONTEXT
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-slate-950 tracking-tight leading-[1.1]">
              Part designer,{' '}
              <span className="italic text-rust font-normal">
                part detective.
              </span>
            </h2>

            <p className="text-slate-700 text-base sm:text-lg font-sans leading-relaxed max-w-xl">
              I like the space between a good idea and the moment it finally clicks for a player.
              My job is to find that moment, make it feel inevitable, then build the systems that get us there.
            </p>
          </div>

          {/* Right Column Field Notes List */}
          <div className="lg:col-span-5 space-y-6 pt-4 lg:pt-0">
            <div className="font-mono-code text-xs tracking-widest text-slate-500 uppercase border-b grid-border-b pb-3">
              FIELD NOTES / 2021–NOW
            </div>

            <div className="space-y-6">
              {contextNotes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-start space-x-6 border-b grid-border-b pb-6"
                >
                  <span className="font-mono-code text-xs text-rust font-bold pt-0.5">
                    {note.id}
                  </span>
                  <p className="font-mono-code text-sm text-slate-800 leading-snug">
                    {note.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
