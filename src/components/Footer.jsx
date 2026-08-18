import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-footer text-white py-16 lg:py-24 border-t dark-grid-border-t">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 space-y-16">
        
        {/* Top Headline Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b dark-grid-border-b pb-12">
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Let’s make{' '}
            <span className="italic text-rust font-normal">
              something playable.
            </span>
          </h2>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-2 font-mono-code text-xs text-slate-400 hover:text-white transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Credits Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between font-mono-code text-xs text-slate-500 gap-4">
          <div>
            MIRA <span className="text-rust">/ DEV</span>
          </div>

          <div>
            Built with curiosity · 2025
          </div>
        </div>

      </div>
    </footer>
  );
}
