import React, { useState, useEffect } from 'react';
import { ExternalLink, FileText, Upload, X } from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/portfolioData';
import { PdfPreviewViewer } from './PdfPreviewViewer';

export const ResearchSection: React.FC = () => {
  const [biomedFileUrl, setBiomedFileUrl] = useState<string | null>(null);
  const [activeAccessId, setActiveAccessId] = useState<string | null>(null);
  const [activeDocType, setActiveDocType] = useState<'paper' | 'slides'>('paper');

  useEffect(() => {
    let cancelled = false;
    const fallbackPdfUrl = `${import.meta.env.BASE_URL}biomedical-3d-printing.pdf`;
    fetch(fallbackPdfUrl, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!cancelled && res.ok && contentType.includes('pdf')) {
          setBiomedFileUrl(fallbackPdfUrl);
        }
      })
      .catch(() => {
        // Ignore if file not yet present
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handlePaperUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBiomedFileUrl(url);
      setActiveAccessId(id);
      setActiveDocType('paper');
    }
  };

  return (
    <section id="research" className="bg-[#FAF7F2] text-[#111116] py-20 md:py-28 border-b-2 border-[#111116]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111116]">
            Research
          </h2>
        </div>

        {/* Research Cards */}
        <div className="space-y-8">
          {RESEARCH_ITEMS.map((item) => {
            const resolvedUrl = item.id === 'res-2' ? biomedFileUrl || item.fileUrl : item.fileUrl;
            const isDrawerOpen = activeAccessId === item.id;
            const previewUrl =
              activeDocType === 'slides' && item.slidesUrl ? item.slidesUrl : resolvedUrl;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#1E4EE0] text-white border-2 border-[#111116] shadow-[8px_8px_0px_#111116] p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-[#D2FD51] mb-3">
                    {item.venue} · {item.year}
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                    {item.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#D2FD51] font-bold mb-5">
                    {item.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal mb-8 max-w-3xl">
                    {item.summary}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-6 border-t border-white/25 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono font-semibold text-white/85">
                    {item.disciplineLabel || 'Research Publication'}
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    {item.notionUrl && (
                      <a
                        href={item.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vibrant-btn-primary flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-full whitespace-nowrap shrink-0"
                      >
                        <span>Read Paper on Notion</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {item.canvaUrl && (
                      <a
                        href={item.canvaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#111116] bg-[#FAF7F2] hover:bg-white rounded-full transition-colors border-2 border-[#111116] shadow-[3px_3px_0px_#111116] whitespace-nowrap shrink-0"
                      >
                        <span>Canva Presentation</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {item.accessLabel && (
                      resolvedUrl ? (
                        <>
                          <a
                            href={resolvedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="vibrant-btn-primary flex items-center gap-2 px-6 py-2.5 text-xs font-extrabold rounded-full whitespace-nowrap shrink-0"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>{item.accessLabel}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              if (isDrawerOpen) {
                                setActiveAccessId(null);
                              } else {
                                setActiveDocType('paper');
                                setActiveAccessId(item.id);
                              }
                            }}
                            className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#111116] bg-[#FAF7F2] hover:bg-white rounded-full transition-colors border-2 border-[#111116] shadow-[3px_3px_0px_#111116] cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <span>{isDrawerOpen ? 'Hide Preview' : 'Preview PDF'}</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveAccessId(isDrawerOpen ? null : item.id)}
                          className="vibrant-btn-primary flex items-center gap-2 px-6 py-2.5 text-xs font-extrabold rounded-full cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>{item.accessLabel}</span>
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Inline Document Preview or Attachment Panel */}
                {isDrawerOpen && (
                  <div className="mt-6 p-4 sm:p-5 rounded-xl bg-[#111116] text-white border-2 border-[#D2FD51]/60">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="text-xs font-mono font-bold text-[#D2FD51] uppercase tracking-wider mb-1">
                          Research Document Preview
                        </div>
                        <p className="text-sm text-neutral-200">
                          {previewUrl
                            ? item.title
                            : 'This research file is ready to be attached. You can also upload a local PDF preview right here.'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.slidesUrl && resolvedUrl && (
                          <div className="flex items-center rounded-full bg-white/10 p-1 border border-white/15">
                            <button
                              type="button"
                              onClick={() => setActiveDocType('paper')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                activeDocType === 'paper'
                                  ? 'bg-[#D2FD51] text-[#111116]'
                                  : 'text-white/80 hover:text-white'
                              }`}
                            >
                              Full Report
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveDocType('slides')}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                activeDocType === 'slides'
                                  ? 'bg-[#D2FD51] text-[#111116]'
                                  : 'text-white/80 hover:text-white'
                              }`}
                            >
                              Slides
                            </button>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setActiveAccessId(null)}
                          aria-label="Close document panel"
                          className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {previewUrl ? (
                      <PdfPreviewViewer
                        url={previewUrl}
                        title={
                          activeDocType === 'slides'
                            ? `${item.title} Slides`
                            : item.title
                        }
                        downloadFilename={
                          activeDocType === 'slides'
                            ? 'Barriers_to_Adoption_of_3D_Printing_Presentation.pdf'
                            : 'Barriers_to_Adoption_of_3D_Printing_Biomedical_Devices.pdf'
                        }
                      />
                    ) : (
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="vibrant-btn-secondary flex items-center gap-2 px-4 py-2 text-xs font-extrabold rounded-full cursor-pointer">
                          <Upload className="w-3.5 h-3.5 text-[#111116]" />
                          <span>Attach PDF File</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => handlePaperUpload(item.id, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
