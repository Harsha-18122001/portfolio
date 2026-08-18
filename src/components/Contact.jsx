import React, { useState } from 'react';
import { Mail, Github, Linkedin, ArrowUpRight, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="bg-rust text-white py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column Info */}
          <div className="lg:col-span-6 space-y-8">
            <div className="font-mono-code text-xs tracking-widest text-rust-light uppercase">
              OPEN CHANNEL / 05
            </div>

            <h2 className="text-4xl sm:text-6xl font-serif text-white tracking-tight leading-tight">
              {contact.headlinePrefix}
              <span className="italic">{contact.headlineEmphasis}</span>
            </h2>

            <p className="text-white/90 text-base sm:text-lg font-sans leading-relaxed max-w-md">
              {contact.bio}
            </p>

            {/* Social Links Row */}
            <div className="pt-4 flex flex-wrap items-center gap-6 font-mono-code text-xs">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center space-x-2 text-white hover:text-sand transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{contact.email}</span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-white hover:text-sand transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-white hover:text-sand transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-6 lg:pl-6">
            <form onSubmit={handleSubmit} className="space-y-8 font-mono-code text-xs">
              
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-white/70 tracking-wider uppercase">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ada Lovelace"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-white/70 tracking-wider uppercase">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  placeholder="ada@studio.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="block text-white/70 tracking-wider uppercase">
                  WHAT ARE YOU MAKING?
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Tell me a little about the world..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              {/* Submit Button & Notification */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="inline-flex items-center space-x-2 bg-slate-950 text-white px-6 py-3.5 hover:bg-slate-900 transition-colors disabled:opacity-80 cursor-pointer"
                >
                  {isSubmitted ? (
                    <>
                      <span>Transmission sent</span>
                      <Check className="w-4 h-4 text-emerald-400" />
                    </>
                  ) : (
                    <>
                      <span>Send transmission</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {isSubmitted && (
                  <span className="text-white/90 text-xs animate-fadeIn">
                    ✓ Message received — I’ll get back to you soon.
                  </span>
                )}
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
