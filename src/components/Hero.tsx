import React from 'react';
import { Mail, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section id="hero" className="relative bg-[#1E4EE0] text-white border-b-2 border-[#111116] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-16 md:py-20">
        
        {/* Main 2-Column Split: Editorial Identity on Left, Speaking Video on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              {/* Location Marker */}
              <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#D2FD51] mb-4">
                {PERSONAL_INFO.location}
              </div>

              {/* Clean Name */}
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold tracking-tight text-white leading-[0.98] mb-4">
                {PERSONAL_INFO.name}
              </h1>

              {/* Title: 3x National Champion */}
              <div className="text-xl sm:text-2xl font-bold text-[#D2FD51] tracking-tight mb-6">
                {PERSONAL_INFO.role}
              </div>

              {/* Reserved Space for Bio */}
              <div className="min-h-[3.5rem] mb-8 flex flex-col justify-center">
                {PERSONAL_INFO.bio ? (
                  <p className="text-base text-white/95 font-normal leading-relaxed max-w-xl">
                    {PERSONAL_INFO.bio}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              {/* Primary Action Row: Contact + LinkedIn */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenContact}
                  className="vibrant-btn-primary px-6 py-3 text-xs sm:text-sm font-extrabold rounded-full cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#111116]" />
                  <span>Contact</span>
                </button>

                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hasib Zia LinkedIn Profile"
                  className="p-3 bg-[#FAF7F2] text-[#111116] hover:bg-[#D2FD51] border-2 border-[#111116] rounded-full transition-colors shadow-[3px_3px_0px_#111116]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              {/* Direct Inquiries line */}
              <div className="mt-8 pt-6 border-t border-white/25 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="text-white/80 font-medium">Direct Inquiries:</span>
                <button 
                  onClick={onOpenContact}
                  className="text-white font-bold hover:text-[#D2FD51] hover:underline underline-offset-4 cursor-pointer"
                >
                  {PERSONAL_INFO.email}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Speaking Video in Crisp Gallery Frame */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl p-3 sm:p-4 bg-[#FAF7F2] text-[#111116] border-2 border-[#111116] shadow-[8px_8px_0px_#111116]">
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#111116] border-2 border-[#111116]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${PERSONAL_INFO.speakingVideoId}?rel=0`}
                  title="Hasib Zia Speaking"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Caption Under Video */}
              <div className="mt-3 px-1 flex items-center justify-between gap-4 text-xs">
                <span className="font-bold text-[#111116]">Hasib Zia · National Champion Speech</span>
                <span className="font-mono text-[11px] font-semibold text-neutral-700 whitespace-nowrap shrink-0">Limerick, Ireland</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
