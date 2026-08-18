import React from 'react';
import { X, Download, Briefcase, GraduationCap, Code } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-4xl bg-sand rounded-none border grid-border-t shadow-2xl overflow-hidden max-h-[90vh] flex flex-col z-10">
        
        {/* Modal Header */}
        <div className="p-6 border-b grid-border-b flex items-center justify-between bg-sand-light">
          <div>
            <span className="font-mono-code text-xs text-rust font-bold tracking-wider block">
              CURRICULUM VITAE
            </span>
            <h2 className="text-2xl font-serif text-slate-950 font-semibold">
              Mira Dev — Resume
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => alert("Downloading Mira_Dev_Resume_2025.pdf...")}
              className="inline-flex items-center space-x-2 bg-slate-900 text-white font-mono-code text-xs px-4 py-2 hover:bg-rust transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 font-mono-code text-xs">
          
          {/* Executive Summary */}
          <div className="space-y-2 border-b grid-border-b pb-6">
            <h3 className="text-slate-500 font-bold uppercase tracking-wider">
              Profile
            </h3>
            <p className="font-sans text-slate-800 text-sm leading-relaxed">
              Gameplay Programmer & Technical Designer based in Helsinki with 4+ years of experience engineering game systems, rapid prototyping, dynamic AI/FOV mechanics, and leading playtest data reviews. Specializing in Unity (C#), Godot (GDScript), and Unreal Engine (Blueprints/C++).
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-rust font-bold uppercase tracking-wider">
              <Briefcase className="w-4 h-4" />
              <span>Experience</span>
            </div>

            <div className="space-y-6">
              <div className="border-l-2 border-rust pl-4 space-y-1">
                <div className="flex items-center justify-between text-slate-950 font-bold">
                  <span>Lead Systems Designer — North Light Studio</span>
                  <span>2023 – Present</span>
                </div>
                <p className="font-sans text-slate-700 text-xs">
                  Engineered modular gaze-perception shaders, dialogue state machines, and FMOD spatial audio occlusion pipelines for narrative titles. Reduced onboarding friction by 42%.
                </p>
              </div>

              <div className="border-l-2 border-slate-400 pl-4 space-y-1">
                <div className="flex items-center justify-between text-slate-950 font-bold">
                  <span>Gameplay Programmer — Horizon Games</span>
                  <span>2021 – 2023</span>
                </div>
                <p className="font-sans text-slate-700 text-xs">
                  Built reusable gameplay ability frameworks (GAS) supporting multi-agent local physics interactions. Developed custom WebGL prototypes tested by over 500 players.
                </p>
              </div>
            </div>
          </div>

          {/* Education & Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t grid-border-t pt-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-rust font-bold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </div>
              <div className="space-y-1">
                <div className="font-bold text-slate-950">B.S. Game Development & Computer Science</div>
                <div className="text-slate-600">Aalto University, Finland (2017 – 2021)</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-rust font-bold uppercase tracking-wider">
                <Code className="w-4 h-4" />
                <span>Core Competencies</span>
              </div>
              <div className="text-slate-800 space-y-1">
                <div>• Unity (C#) / Godot (GDScript) / Unreal Engine</div>
                <div>• FMOD Studio & WebAudio API Spatialization</div>
                <div>• Rapid Prototyping & Playtest Facilitation</div>
                <div>• Perforce / Git CI/CD Automation</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t grid-border-t bg-sand-light text-center font-mono-code text-xs text-slate-500">
          Mira Dev · Portfolio 2025 · Available for select projects & full-time roles
        </div>

      </div>
    </div>
  );
}
