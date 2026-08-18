import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { profile } = portfolioData;

  return (
    <section className="relative bg-sand grid-border-b overflow-hidden py-16 lg:py-24">
      {/* Side Vertical Portfolio Label */}
      <div className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 origin-right rotate-90 text-rust font-mono-code text-xs tracking-widest pointer-events-none select-none opacity-80">
        {profile.portfolioCode}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Monospace Badge */}
            <div className="font-mono-code text-xs tracking-widest text-slate-500 uppercase">
              {profile.title}
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-[1.08] text-slate-900 tracking-tight">
              {profile.heroHeadlinePrefix}
              <span className="italic text-rust font-normal">
                {profile.heroHeadlineItalic}
              </span>
              {profile.heroHeadlineSuffix}
            </h1>

            {/* Bio Paragraph */}
            <p className="text-lg sm:text-xl text-slate-600 font-sans max-w-2xl leading-relaxed">
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-sm font-mono-code">
              <a
                href="#work"
                className="inline-flex items-center space-x-2 text-slate-900 hover:text-rust border-b border-slate-900 hover:border-rust pb-1 transition-colors"
              >
                <span>View selected work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center space-x-2 text-slate-900 hover:text-rust border-b border-slate-900 hover:border-rust pb-1 transition-colors cursor-pointer"
              >
                <span>Download resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column Callout Card */}
          <div className="lg:col-span-4 lg:pt-12">
            <div className="pl-6 border-l-2 border-rust space-y-4">
              <span className="text-rust text-xl font-mono-code font-bold block">
                *
              </span>
              <p className="font-mono-code text-sm sm:text-base text-slate-800 leading-relaxed">
                Currently making{' '}
                <strong className="font-bold text-slate-950">
                  small worlds with big feelings.
                </strong>
              </p>

              <div className="font-mono-code text-xs text-slate-500 space-y-1 pt-2">
                <div>{profile.location}</div>
                <div>{profile.availability}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
