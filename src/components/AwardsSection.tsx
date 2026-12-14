import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { AWARDS, NEWS_ARTICLES } from '../data/portfolioData';

export const AwardsSection: React.FC = () => {
  return (
    <section id="awards" className="bg-[#FF5D3A] text-[#111116] py-20 md:py-28 border-b-2 border-[#111116]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading: Awards */}
        <div className="mb-12">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111116]">
            Awards
          </h2>
        </div>

        {/* 4 Verified Awards Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {AWARDS.map((award) => (
            <div
              key={award.id}
              className="vibrant-card-light p-7 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono font-bold text-neutral-700 mb-3">
                  <span className="text-[#1E4EE0]">{award.organization}</span>
                  <span className="tabular-nums text-[#111116]">{award.year}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#111116] tracking-tight mb-2.5">
                  {award.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-800 leading-relaxed font-normal">
                  {award.description}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t-2 border-[#111116]/10 flex items-center justify-between text-xs text-[#111116]">
                <span className="font-semibold text-neutral-700">
                  {award.organization}
                </span>
                <span className="flex items-center gap-1.5 font-bold text-[#111116]">
                  <ShieldCheck className="w-4 h-4 text-[#1E4EE0]" />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Me on the news subsection */}
        <div id="articles" className="pt-8 border-t-2 border-[#111116]/25 scroll-mt-20">
          <div className="mb-8">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111116]">
              Me on the news:
            </h3>
          </div>

          {/* 6 Official News Articles in Deep Ink Contrast Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="vibrant-card-ink p-7 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold mb-3">
                    <span className="text-[#D2FD51] uppercase tracking-wider">{article.outlet}</span>
                    <span className="text-neutral-300 tabular-nums">{article.date}</span>
                  </div>

                  <h4 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight mb-3 leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-sm text-neutral-300 leading-relaxed font-normal mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex justify-between items-center gap-4">
                  <span className="text-xs font-medium text-neutral-400">
                    Official Coverage
                  </span>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#D2FD51] hover:bg-white text-[#111116] font-extrabold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Read Article</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#111116]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
