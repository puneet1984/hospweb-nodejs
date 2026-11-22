import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CLINIC_BANNERS } from '../data/hospitalData';
import { SafeImage } from './SafeImage';

interface BannerLightboxProps {
  isOpen: boolean;
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function BannerLightbox({
  isOpen,
  activeIndex,
  onChangeIndex,
  onClose,
}: BannerLightboxProps) {
  const total = CLINIC_BANNERS.length;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % total);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + total) % total);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, total, onChangeIndex, onClose]);

  if (!isOpen) return null;

  const banner = CLINIC_BANNERS[activeIndex] ?? CLINIC_BANNERS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="banner-lightbox-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#0F5C5C] tabular-nums">
              Notice {activeIndex + 1} of {total} · {banner.category}
            </p>
            <h2
              id="banner-lightbox-title"
              className="font-display text-lg sm:text-xl font-semibold text-slate-900 truncate"
            >
              {banner.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close clinic posters gallery"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-slate-100 flex items-center justify-center p-4 sm:p-6 min-h-[240px] sm:min-h-[380px]">
          <SafeImage
            src={banner.src}
            alt={banner.title}
            fallbackTitle={banner.title}
            className="max-h-[58vh] w-auto max-w-full object-contain rounded-lg border border-slate-200 bg-white"
          />

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + total) % total)}
            aria-label="Previous clinic notice"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 border border-slate-300 text-slate-800 hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % total)}
            aria-label="Next clinic notice"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 border border-slate-300 text-slate-800 hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600">{banner.description}</p>
          <div className="flex items-center gap-1.5 shrink-0">
            {CLINIC_BANNERS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`View ${item.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 bg-[#0F5C5C]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
