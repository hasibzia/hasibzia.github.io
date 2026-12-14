import React from 'react';
import { ArrowUp, Linkedin, Github, Mail, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#D2FD51] text-[#111116] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Interactive Contact Callout Band inspired by spencergabor.work */}
        <div className="pb-12 mb-10 border-b-2 border-[#111116] flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#111116]/80 mb-3">
              Contact & Inquiries
            </div>
            <button
              onClick={onOpenContact}
              className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111116] rounded-lg"
            >
              <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#111116] group-hover:text-[#1E4EE0] transition-colors inline-flex items-center gap-3">
                <span>Get in Touch</span>
                <ArrowUpRight className="w-9 h-9 sm:w-12 sm:h-12 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </button>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#111116]/75">
              Direct Email
            </span>
            <button
              onClick={onOpenContact}
              className="font-mono text-sm sm:text-base font-bold text-[#111116] hover:text-[#1E4EE0] underline underline-offset-4 cursor-pointer"
            >
              {PERSONAL_INFO.email}
            </button>
          </div>
        </div>

        {/* Navigation & Connect Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b-2 border-[#111116]/20">
          <div className="font-display text-2xl font-extrabold text-[#111116] tracking-tight">
            {PERSONAL_INFO.name}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-bold text-[#111116]">
            <button onClick={() => onNavigate('projects')} className="hover:text-[#1E4EE0] hover:underline underline-offset-4 cursor-pointer">
              Projects
            </button>
            <button onClick={() => onNavigate('awards')} className="hover:text-[#1E4EE0] hover:underline underline-offset-4 cursor-pointer">
              Awards
            </button>
            <button onClick={() => onNavigate('articles')} className="hover:text-[#1E4EE0] hover:underline underline-offset-4 cursor-pointer">
              Articles
            </button>
            <button onClick={() => onNavigate('research')} className="hover:text-[#1E4EE0] hover:underline underline-offset-4 cursor-pointer">
              Research
            </button>
            <button onClick={onOpenContact} className="underline underline-offset-4 cursor-pointer font-extrabold">
              Contact
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-[#111116]/80 mr-1">Connect:</span>
            
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hasib Zia LinkedIn"
              className="p-2.5 bg-[#FAF7F2] text-[#111116] hover:bg-[#111116] hover:text-white rounded-full transition-colors border-2 border-[#111116]"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hasib Zia GitHub"
              className="p-2.5 bg-[#FAF7F2] text-[#111116] hover:bg-[#111116] hover:text-white rounded-full transition-colors border-2 border-[#111116]"
            >
              <Github className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenContact}
              aria-label="Email Hasib Zia"
              className="p-2.5 bg-[#FAF7F2] text-[#111116] hover:bg-[#111116] hover:text-white rounded-full transition-colors border-2 border-[#111116] cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright & Location */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#111116] font-mono font-semibold">
          <div>
            Hasib Zia © 2026. All rights reserved.
          </div>

          <div className="flex items-center gap-5">
            <span>Limerick, Ireland</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#111116] hover:text-[#1E4EE0] hover:underline underline-offset-4 transition-colors cursor-pointer font-bold"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
