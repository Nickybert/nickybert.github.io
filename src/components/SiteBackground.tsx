import { useEffect, useRef } from 'react';

type Palette = { node: string; line: string; gold: string };

const LIGHT: Palette = {
  node: '11, 13, 16',
  line: '11, 13, 16',
  gold: '224, 163, 94',
};

const DARK: Palette = {
  node: '244, 246, 248',
  line: '244, 246, 248',
  gold: '224, 163, 94',
};

type BgNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
};

const MAX_LINK = 130;

// Faint, ambient network constellation that sits behind the whole page.
// It is deliberately subtle so text stays readable, and it follows the
// site's light/dark theme. It never intercepts pointer events.
const SiteBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let nodes: BgNode[] = [];
    let w = 0;
    let h = 0;
    let palette: Palette = LIGHT;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const readTheme = () => {
      const t =
        document.documentElement.getAttribute('data-theme') ||
        document.body.getAttribute('data-theme') ||
        'light';
      palette = t === 'dark' ? DARK : LIGHT;
    };

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(28, Math.min(85, Math.floor((w * h) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.1 + 0.9,
        gold: Math.random() < 0.25,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MAX_LINK * MAX_LINK) {
            const a = (1 - Math.sqrt(d2) / MAX_LINK) * 0.055;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(${palette.line}, ${a.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.gold
          ? `rgba(${palette.gold}, 0.5)`
          : `rgba(${palette.node}, 0.3)`;
        ctx.fill();
      }
    };

    const tick = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    readTheme();
    seed();
    draw();
    if (!reduced) raf = requestAnimationFrame(tick);

    const onResize = () => {
      seed();
      draw();
    };
    window.addEventListener('resize', onResize);

    const observer = new MutationObserver(() => {
      readTheme();
      draw();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
};

export default SiteBackground;
