import { useEffect, useState } from 'react';
import { FileText, FlaskConical, BookOpen, Maximize2, X } from 'lucide-react';

// Figures signposting the movements work (Work in Progress).
// All figures © Nicholas C. Anakwue, 2026. All rights reserved.
const FIGURES = [
  {
    src: '/images/research/endsars-network.png',
    alt: 'Network graph of the #EndSARS movement, showing a decentralised structure with many interconnected clusters and no single centre',
    title: 'Network structure of #EndSARS',
    caption: '32,291 nodes · 46,281 edges. Decentralised and polycentric — no single centre holds the movement together.',
    credit: '© Nicholas C. Anakwue, 2026',
  },
  {
    src: '/images/research/thisflag-network.png',
    alt: 'Network graph of the #ThisFlag movement, showing a dense central core with peripheral nodes around it',
    title: 'Network structure of #ThisFlag',
    caption: '2,137 nodes · 6,668 edges. A core–periphery broadcast structure, organised around a small central core.',
    credit: '© Nicholas C. Anakwue, 2026',
  },
  {
    src: '/images/research/africa-protest-hotspots-map.png',
    alt: 'Map of Africa showing protest hotspots from 2005 to 2025, with the largest concentrations in North Africa, West Africa and East Africa',
    title: 'Protest hotspots across Africa',
    caption: '1 January 2005 – 23 October 2025. Author’s visualisation in R of ACLED data (accessed 23 October 2026).',
    credit: '© Nicholas C. Anakwue, 2026',
  },
  {
    src: '/images/research/africa-protest-events-graph.png',
    alt: 'Stacked bar chart of protest events per month across Africa from 2005 to 2025, peaking in October 2020',
    title: 'Protest activity across Africa',
    caption: 'Events per month, 1 January 2005 – 23 October 2025. Author’s visualisation in R of ACLED data (accessed 23 October 2026). Peak month: October 2020 (1,630 events).',
    credit: '© Nicholas C. Anakwue, 2026',
  },
];

// bg-[#F4F6F8] with section-light
const Research = () => {
  const [selected, setSelected] = useState<number | null>(null);

  // Close the figure lightbox with Escape.
  useEffect(() => {
    if (selected === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <>
      <section id="research" className="relative w-full section-light py-[4vh] lg:py-[5vh] z-40 transition-colors duration-300 scroll-mt-24">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw]">

          <div className="section-label animate-slide-left">Research &amp; Teaching</div>

          {/* text-[#0B0D10] with text-foreground */}
          <h2 className="animate-slide-left text-[clamp(24px,2.6vw,36px)] font-semibold text-foreground transition-colors duration-300 mb-8">
            Research &amp; Teaching
          </h2>

          {/* CV link */}
          <div className="animate-on-scroll mb-8">
            {/* bg-white with bg-card, text-[#0B0D10] with text-foreground, and border-[#0B0D10]/10 with border-border */}
            <a
              href="/Nicholas-Anakwue-Academic-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-card rounded-lg px-4 py-2.5 text-sm font-medium text-foreground border border-border hover:border-[#e0a35e] hover:text-[#e0a35e] transition-all duration-300 group"
              style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
            >
              <FileText size={17} className="text-[#e0a35e]" />
              <span>View Updated CV</span>
              {/* text-[#0B0D10]/30 with text-muted-foreground */}
              <span className="ml-1 text-muted-foreground group-hover:text-[#e0a35e]/60 transition-colors">↗</span>
            </a>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-6xl">

            {/* Work in Progress */}
            <div className="animate-slide-left card-base">
              <div className="flex items-center gap-2.5 mb-4">
                <FlaskConical size={17} className="text-[#e0a35e] shrink-0" />
                <h3 className="text-sm font-semibold text-foreground font-mono tracking-wide uppercase transition-colors duration-300">
                  Work in Progress
                </h3>
              </div>
              <ul className="space-y-3">
                {/* text-[#0B0D10]/75 with text-muted-foreground */}
                <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                  Comparative DyNAM and ERGM modelling of Twitter interaction networks across #EndSARS and #ThisFlag protest movements.
                </li>
                <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                  Thematic analysis of qualitative interview data from protest actors from the core and periphery of #EndSARS and #ThisFlag protest movements.
                </li>
              </ul>
            </div>

            {/* Teaching */}
            <div className="animate-slide-right card-base">
              <div className="flex items-center gap-2.5 mb-4">
                <BookOpen size={17} className="text-[#e0a35e] shrink-0" />
                <h3 className="text-sm font-semibold text-foreground font-mono tracking-wide uppercase transition-colors duration-300">
                  Teaching
                </h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                  <span>
                    {/* text-[#0B0D10] with text-foreground */}
                    <span className="font-medium text-foreground transition-colors duration-300">POL113 – Politics in Action</span>
                    <br />Queen Mary University of London
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                  <span>
                    <span className="font-medium text-foreground transition-colors duration-300">POL109 – Global Histories</span>
                    <br />Queen Mary University of London
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
                  <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                  <span>
                    <span className="font-medium text-foreground transition-colors duration-300">POL284 – Comparative Politics</span>
                    <br />Queen Mary University of London
                  </span>
                </li>
              </ul>
            </div>

          </div>

          {/* Figures — visual signposts for the movements work */}
          <div className="animate-on-scroll mt-10">
            <div className="flex items-center gap-2.5 mb-2">
              <FlaskConical size={17} className="text-[#e0a35e] shrink-0" />
              <h3 className="text-sm font-semibold text-foreground font-mono tracking-wide uppercase transition-colors duration-300">
                Figures
              </h3>
            </div>
            <p className="text-[14px] text-muted-foreground leading-relaxed mb-6 max-w-2xl transition-colors duration-300">
              Visual signposts from the movements work — the network structures of #EndSARS and #ThisFlag, and protest activity across Africa. Click a figure to enlarge it.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FIGURES.map((fig, i) => (
                <figure key={fig.src} className="card-base group">
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-label={`Enlarge Figure ${i + 1}: ${fig.title}`}
                    className="relative block w-full cursor-zoom-in rounded-lg overflow-hidden"
                  >
                    <img
                      src={fig.src}
                      alt={fig.alt}
                      loading="lazy"
                      className="w-full h-auto"
                    />
                    <span className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                      <Maximize2 size={14} />
                    </span>
                  </button>
                  <figcaption className="pt-4">
                    <p className="text-[15px] font-semibold text-foreground transition-colors duration-300">
                      Figure {i + 1} — {fig.title}
                    </p>
                    <p className="text-[14px] text-muted-foreground leading-relaxed mt-1 transition-colors duration-300">
                      {fig.caption}
                    </p>
                    <p className="font-mono text-[0.65rem] tracking-wide text-muted-foreground/80 mt-2">
                      {fig.credit}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed mt-6 transition-colors duration-300">
              All figures © Nicholas C. Anakwue, 2026. All rights reserved. To reuse a figure, please ask first —{' '}
              <a href="mailto:n.anakwue@qmul.ac.uk" className="text-link">n.anakwue@qmul.ac.uk</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Figure lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={FIGURES[selected].alt}
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X size={18} />
          </button>
          <img
            src={FIGURES[selected].src}
            alt={FIGURES[selected].alt}
            className="max-w-full max-h-[78vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 max-w-xl text-center text-sm text-white/90 leading-relaxed" onClick={(e) => e.stopPropagation()}>
            Figure {selected + 1} — {FIGURES[selected].title}. {FIGURES[selected].caption}
          </p>
          <p className="mt-1 text-xs text-white/50" onClick={(e) => e.stopPropagation()}>
            {FIGURES[selected].credit}
          </p>
        </div>
      )}
    </>
  );
};

export default Research;
