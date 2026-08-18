import React from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

export default function Header({ onOpenResume }) {
  return (
    <header className="sticky top-0 z-40 bg-sand/90 backdrop-blur-md grid-border-b transition-all">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="font-mono-code text-sm tracking-wider font-bold group">
          MIRA <span className="text-rust group-hover:opacity-80 transition-opacity">/ DEV</span>
        </a>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-mono-code tracking-wide">
          <a href="#work" className="hover-link text-slate-700 hover:text-slate-900 transition-colors">
            Work
          </a>
          <a href="#process" className="hover-link text-slate-700 hover:text-slate-900 transition-colors">
            Process
          </a>
          <a href="#about" className="hover-link text-slate-700 hover:text-slate-900 transition-colors">
            About
          </a>
          <a href="#contact" className="hover-link text-slate-700 hover:text-slate-900 transition-colors">
            Contact
          </a>
          <button 
            onClick={onOpenResume}
            className="flex items-center space-x-1 text-slate-700 hover:text-rust transition-colors cursor-pointer"
          >
            <span>Resume</span>
            <ArrowDown className="w-3 h-3" />
          </button>
        </nav>

        {/* Let's Talk CTA button */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onOpenResume}
            className="md:hidden flex items-center space-x-1 text-xs font-mono-code text-slate-700"
          >
            <span>Resume</span>
            <ArrowDown className="w-3 h-3" />
          </button>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-slate-900 text-white text-xs font-mono-code px-5 py-2.5 hover:bg-rust transition-colors duration-200"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
