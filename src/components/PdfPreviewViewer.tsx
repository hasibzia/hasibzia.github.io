import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Loader2 } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfPreviewViewerProps {
  url: string;
  title: string;
  downloadFilename?: string;
}

export const PdfPreviewViewer: React.FC<PdfPreviewViewerProps> = ({
  url,
  title,
  downloadFilename = 'document.pdf',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(800);

  // Track responsive container width for sharp canvas sizing
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.max(280, Math.floor(el.clientWidth - 16));
      setContainerWidth(next);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load PDF document when url changes
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setErrorMsg(null);
    setCurrentPage(1);
    setNumPages(0);

    const loadingTask = pdfjsLib.getDocument({ url });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.cleanup();
          return;
        }
        if (pdfDocRef.current) {
          pdfDocRef.current.cleanup();
        }
        pdfDocRef.current = doc;
        setNumPages(doc.numPages);
        setIsLoading(false);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('PDF load error:', err);
          setErrorMsg('Unable to render preview inline. Use Download PDF or Open in New Tab below.');
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
      loadingTask.destroy();
    };
  }, [url]);

  // Clean up loaded PDF on unmount
  useEffect(() => {
    return () => {
      if (pdfDocRef.current) {
        pdfDocRef.current.cleanup();
        pdfDocRef.current = null;
      }
    };
  }, []);

  // Render active page onto canvas
  useEffect(() => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas || isLoading || errorMsg || currentPage < 1 || currentPage > numPages) {
      return;
    }

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;
    setIsRendering(true);

    doc
      .getPage(currentPage)
      .then((page) => {
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetCssWidth = Math.min(containerWidth, 920);
        const scale = targetCssWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * dpr });

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });

        return renderTask.promise;
      })
      .then(() => {
        if (!cancelled) {
          setIsRendering(false);
        }
      })
      .catch((err) => {
        if (!cancelled && err?.name !== 'RenderingCancelledException') {
          console.error('PDF page render error:', err);
          setIsRendering(false);
        }
      });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [url, currentPage, numPages, isLoading, errorMsg, containerWidth]);

  return (
    <div ref={wrapperRef} className="w-full space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1A1A22] border border-white/15 rounded-lg px-3 py-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={isLoading || currentPage <= 1}
            aria-label="Previous page"
            className="p-1.5 rounded-md bg-white/10 hover:bg-[#D2FD51] hover:text-[#111116] text-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="font-mono text-xs font-bold text-white px-2">
            {numPages > 0 ? `Page ${currentPage} / ${numPages}` : 'Loading...'}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
            disabled={isLoading || currentPage >= numPages}
            aria-label="Next page"
            className="p-1.5 rounded-md bg-white/10 hover:bg-[#D2FD51] hover:text-[#111116] text-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={url}
            download={downloadFilename}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-full bg-[#FAF7F2] hover:bg-white text-[#111116] border border-[#111116] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </a>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-full bg-[#D2FD51] hover:bg-white text-[#111116] border border-[#111116] transition-colors"
          >
            <span>Open Tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="relative w-full min-h-[320px] rounded-lg bg-[#0B0B0F] border border-white/15 p-2 flex items-center justify-center overflow-hidden">
        {(isLoading || isRendering) && !errorMsg && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/45 z-10 pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111116] border border-[#D2FD51]/60 text-xs font-mono text-[#D2FD51]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Rendering {title}...</span>
            </div>
          </div>
        )}

        {errorMsg ? (
          <div className="p-6 text-center text-sm text-neutral-300 space-y-3">
            <p>{errorMsg}</p>
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            aria-label={`${title} page ${currentPage}`}
            className="max-w-full h-auto block rounded bg-white shadow-lg"
          />
        )}
      </div>
    </div>
  );
};
