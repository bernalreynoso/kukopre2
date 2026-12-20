import { useState } from 'react';
import { Maximize2, X, BookOpen } from 'lucide-react';
import { WorksheetTargetArea } from '../types/kuko';

interface WorksheetPreviewProps {
  src: string;
  pageNumber: number;
  title: string;
  targetArea?: WorksheetTargetArea;
  showHighlight?: boolean;
  compact?: boolean;
}

export function WorksheetPreview({
  src,
  pageNumber,
  title,
  targetArea,
  showHighlight = false,
  compact = false,
}: WorksheetPreviewProps) {
  const [zoomOpen, setZoomOpen] = useState(false);

  return (
    <>
      <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-3.5 sm:p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#563826]">
            <BookOpen className="w-4 h-4 text-[#1D7056] shrink-0" />
            <span>Tu hoja impresa · Página {pageNumber}</span>
          </div>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF9EF] border border-[#EADFD1] hover:bg-[#FFF1D6] text-xs font-bold text-[#563826] cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Ver grande</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className={`relative block w-full overflow-hidden rounded-2xl border border-[#EADFD1] bg-white cursor-zoom-in text-left ${
            compact ? 'max-w-[240px] mx-auto' : 'max-w-[320px] mx-auto'
          }`}
          aria-label={`Ampliar página ${pageNumber} del cuaderno: ${title}`}
        >
          <img
            src={src}
            alt={`Página ${pageNumber} del cuaderno impreso: ${title}`}
            className="w-full h-auto block"
            loading="lazy"
            referrerPolicy="no-referrer"
          />

          {showHighlight && targetArea && (
            <div
              className="absolute rounded-xl border-[3px] border-dashed border-[#F58B78] bg-[#FFD166]/20 pointer-events-none transition-all flex items-end justify-center p-2"
              style={{
                top: `${targetArea.top}%`,
                left: `${targetArea.left}%`,
                width: `${targetArea.width}%`,
                height: `${targetArea.height}%`,
              }}
            >
              <span className="inline-block px-2.5 py-1 rounded-lg bg-[#563826]/95 text-[#FFF9EF] text-[11px] font-bold shadow-sm text-center leading-tight">
                {targetArea.label}
              </span>
            </div>
          )}
        </button>

        {showHighlight && targetArea && (
          <p className="mt-2.5 text-center text-xs font-bold text-[#563826]/80">
            Zona resaltada: {targetArea.label}
          </p>
        )}
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#263B52]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de la página ${pageNumber}`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[92vh] overflow-auto rounded-3xl bg-[#FFF9EF] p-4 sm:p-5 border-2 border-[#EADFD1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="font-display text-lg font-bold text-[#563826]">
                Página {pageNumber} · {title}
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="w-10 h-10 rounded-xl bg-white border border-[#EADFD1] flex items-center justify-center text-[#563826] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-[#EADFD1] bg-white">
              <img
                src={src}
                alt={`Página ${pageNumber} del cuaderno impreso`}
                className="w-full h-auto block"
                referrerPolicy="no-referrer"
              />
              {showHighlight && targetArea && (
                <div
                  className="absolute rounded-xl border-4 border-dashed border-[#F58B78] bg-[#FFD166]/20 pointer-events-none flex items-end justify-center p-2.5"
                  style={{
                    top: `${targetArea.top}%`,
                    left: `${targetArea.left}%`,
                    width: `${targetArea.width}%`,
                    height: `${targetArea.height}%`,
                  }}
                >
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#563826]/95 text-[#FFF9EF] text-xs font-bold shadow-sm">
                    {targetArea.label}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
