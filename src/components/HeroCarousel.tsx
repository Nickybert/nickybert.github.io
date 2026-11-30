import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { HERO_REEL } from '../config';

const AUTO_ADVANCE_MS = 6000;

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const swiped = useRef(false);
  const count = HERO_REEL.length;

  const go = useCallback((d: number) => {
    setIndex((i) => (i + d + count) % count);
  }, [count]);

  // Auto-advance: paused while hovering, while the lightbox is open, or under reduced motion.
  useEffect(() => {
    if (paused || lightbox) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearInterval(t);
  }, [paused, lightbox, count]);

  // Keyboard controls while the lightbox is open.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, go]);

  const slide = HERO_REEL[index];

  return (
    <>
      <div
        className="hero-portrait group relative w-full aspect-square lg:aspect-auto lg:flex-1 lg:min-h-0 rounded-xl overflow-hidden cursor-zoom-in"
        role="region"
        aria-roledescription="carousel"
        aria-label="Photos of Nicholas presenting his research"
        style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.12)' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onClick={() => { if (!swiped.current) setLightbox(true); }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) {
            go(dx < 0 ? 1 : -1);
            swiped.current = true;
            window.setTimeout(() => { swiped.current = false; }, 300);
          }
          touchX.current = null;
        }}
      >
        {HERO_REEL.map((s, i) => (
          <div
            key={s.src}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== index}
          >
            <img
              src={s.src}
              alt={i === index ? s.alt : ''}
              className="w-full h-full object-cover"
              style={{ objectPosition: s.position ?? '50% 50%' }}
              draggable={false}
            />
          </div>
        ))}

        {/* Caption */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-3 pointer-events-none">
          <p className="text-white text-xs sm:text-sm leading-snug">{slide.caption}</p>
        </div>

        {/* Expand hint */}
        <span className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
          <Maximize2 size={14} />
        </span>

        {/* Arrows */}
        <button
          type="button"
          aria-label="Previous photo"
          onClick={(e) => { e.stopPropagation(); go(-1); }}
          className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          onClick={(e) => { e.stopPropagation(); go(1); }}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-1.5 pt-3" role="tablist" aria-label="Choose a photo">
        {HERO_REEL.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Photo ${i + 1}: ${s.caption}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-[#e0a35e]' : 'w-2 bg-zinc-400 hover:bg-zinc-500'}`}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={slide.alt}
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightbox(false)}
            className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X size={18} />
          </button>
          <img
            src={slide.src}
            alt={slide.alt}
            className="max-w-full max-h-[78vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 max-w-xl text-center text-sm text-white/90 leading-relaxed" onClick={(e) => e.stopPropagation()}>
            {slide.caption}
          </p>
          <p className="mt-1 text-xs text-white/50">{index + 1} of {count}</p>
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default HeroCarousel;
