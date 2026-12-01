// src/components/SpinningGlobe.tsx
//
// A slowly auto-rotating 3D globe for the About section, in the style of
// the globe on muhammettopal.com: Globe.gl (loaded from the unpkg CDN, so
// no new npm dependency), country outlines, and gold arcs between the
// three cities of Nick's PhD life — London, Lagos and Harare.
//
// If the CDN script, the country data, or WebGL is unavailable, the
// original static network-globe image is shown instead, so the section
// never renders empty. Motion honours prefers-reduced-motion.

import { useEffect, useRef, useState } from 'react';

const GLOBE_SCRIPT_URL =
  'https://unpkg.com/globe.gl@2.45.0/dist/globe.gl.min.js';
const COUNTRIES_URL =
  'https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';

const GOLD = '#e0a35e';

const CITIES = [
  { name: 'London', lat: 51.5072, lng: -0.1276 },
  { name: 'Lagos', lat: 6.5244, lng: 3.3792 },
  { name: 'Harare', lat: -17.8252, lng: 31.0335 },
] as const;

type Arc = {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
};

const ARCS: Arc[] = [
  { startLat: 51.5072, startLng: -0.1276, endLat: 6.5244, endLng: 3.3792 },
  { startLat: 6.5244, startLng: 3.3792, endLat: -17.8252, endLng: 31.0335 },
  { startLat: 51.5072, startLng: -0.1276, endLat: -17.8252, endLng: 31.0335 },
];

type GeoJsonFeatureCollection = {
  features: unknown[];
};

// Minimal surface of the Globe.gl API this component uses. Globe.gl
// returns the same instance from every setter, so the methods are
// chainable.
type GlobeMaterial = {
  color: { set: (colour: string) => void };
  transparent: boolean;
  opacity: number;
  wireframe: boolean;
  roughness: number;
  metalness: number;
};

type GlobeControls = {
  autoRotate: boolean;
  autoRotateSpeed: number;
  enableZoom: boolean;
  enablePan: boolean;
};

type GlobeInstance = {
  width: (w: number) => GlobeInstance;
  height: (h: number) => GlobeInstance;
  backgroundColor: (colour: string) => GlobeInstance;
  showAtmosphere: (show: boolean) => GlobeInstance;
  atmosphereColor: (colour: string) => GlobeInstance;
  atmosphereAltitude: (altitude: number) => GlobeInstance;
  pointsData: (data: unknown[]) => GlobeInstance;
  pointColor: (fn: () => string) => GlobeInstance;
  pointRadius: (radius: number) => GlobeInstance;
  pointAltitude: (altitude: number) => GlobeInstance;
  ringsData: (data: unknown[]) => GlobeInstance;
  arcsData: (data: Arc[]) => GlobeInstance;
  arcStartLat: (key: string) => GlobeInstance;
  arcStartLng: (key: string) => GlobeInstance;
  arcEndLat: (key: string) => GlobeInstance;
  arcEndLng: (key: string) => GlobeInstance;
  arcColor: (fn: () => string) => GlobeInstance;
  arcAltitude: (altitude: number) => GlobeInstance;
  arcStroke: (stroke: number) => GlobeInstance;
  arcDashLength: (length: number) => GlobeInstance;
  arcDashGap: (gap: number) => GlobeInstance;
  arcDashInitialGap: (fn: () => number) => GlobeInstance;
  arcDashAnimateTime: (ms: number) => GlobeInstance;
  polygonsData: (data: unknown[]) => GlobeInstance;
  polygonAltitude: (altitude: number) => GlobeInstance;
  polygonCapColor: (fn: () => string) => GlobeInstance;
  polygonSideColor: (fn: () => string) => GlobeInstance;
  polygonStrokeColor: (fn: () => string) => GlobeInstance;
  polygonsTransitionDuration: (ms: number) => GlobeInstance;
  enablePointerInteraction: (enable: boolean) => GlobeInstance;
  // Empty string = no earth photo texture; the globe renders with just
  // the material colour set in applyTheme.
  globeImageUrl: (url: string) => GlobeInstance;
  scene: () => { visible: boolean };
  globeMaterial: () => GlobeMaterial;
  pointOfView: (
    pov: { lat: number; lng: number; altitude: number },
    transitionMs: number,
  ) => void;
  // NB: in globe.gl 2.45.0 this comes back undefined if called before
  // the library's own setup has run, so callers must not assume it
  // exists immediately after construction.
  controls: () => GlobeControls | undefined;
  _destructor: () => void;
};

type GlobeFactory = (options?: {
  waitForGlobeReady?: boolean;
}) => (element: HTMLElement) => GlobeInstance;

declare global {
  interface Window {
    Globe?: GlobeFactory;
    // TEMPORARY diagnostic (Dec 2026); remove before merging.
    __globeStatus?: string;
  }
}

// One shared script-load promise, so StrictMode's double effect (and any
// remount) does not inject the script twice.
let globeScriptPromise: Promise<GlobeFactory> | null = null;

function loadGlobeScript(): Promise<GlobeFactory> {
  if (typeof window !== 'undefined' && window.Globe) {
    return Promise.resolve(window.Globe);
  }
  if (!globeScriptPromise) {
    globeScriptPromise = new Promise<GlobeFactory>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = GLOBE_SCRIPT_URL;
      script.async = true;
      script.onload = () => {
        if (window.Globe) resolve(window.Globe);
        else reject(new Error('Globe.gl loaded but window.Globe is missing'));
      };
      script.onerror = () =>
        reject(new Error('Globe.gl script failed to load'));
      document.head.appendChild(script);
    });
    // Let a failed load be retried on a later mount.
    globeScriptPromise.catch(() => {
      globeScriptPromise = null;
    });
  }
  return globeScriptPromise;
}

function isDarkTheme(): boolean {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}

const SpinningGlobe = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeInstance | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // TEMPORARY diagnostic (Dec 2026): the globe falls back to the static
  // image in the test browsers with no console access, so the component
  // reports its own stage/failure here. Remove before merging.
  const [status, setStatus] = useState('mounted');

  useEffect(() => {
    window.__globeStatus = status;
  }, [status]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || failed) return;
    setStatus('effect-started');
    if (!hasWebGL()) {
      setStatus('no-webgl');
      setFailed(true);
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let cancelled = false;
    let observer: MutationObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const applyTheme = (globe: GlobeInstance, dark: boolean) => {
      const material = globe.globeMaterial();
      material.color.set(dark ? '#3a4750' : '#dbe4e8');
      material.transparent = true;
      material.opacity = dark ? 0.5 : 0.285714;
      material.wireframe = false;
      material.roughness = 0.88;
      material.metalness = 0;
      globe
        .polygonCapColor(() =>
          dark ? 'rgba(178,198,212,0.8)' : 'rgba(38,58,78,0.85)',
        )
        .polygonSideColor(() =>
          dark ? 'rgba(178,198,212,0.3)' : 'rgba(38,58,78,0.4)',
        )
        .polygonStrokeColor(() =>
          dark ? 'rgba(205,220,230,0.9)' : 'rgba(38,58,78,0.9)',
        );
    };

    const init = async () => {
      try {
        setStatus('loading-script');
        const Globe = await loadGlobeScript();
        if (cancelled || !hostRef.current) return;
        setStatus('script-loaded');

        // waitForGlobeReady: false is essential here. With the default
        // (true) the globe stays hidden until its default earth-photo
        // texture loads from unpkg — a request this site's security
        // headers block (img-src 'self') — so the scene never becomes
        // visible. Skipping the wait shows the globe immediately, and
        // globeImageUrl('') stops the texture being requested at all:
        // the globe renders with just the material colour below.
        const globe = Globe({ waitForGlobeReady: false })(hostRef.current);
        globeRef.current = globe;
        setStatus('globe-created');

        globe
          .width(host.clientWidth)
          .height(host.clientHeight)
          .globeImageUrl('')
          .backgroundColor('rgba(0,0,0,0)')
          .showAtmosphere(true)
          .atmosphereColor('#a9c0cd')
          .atmosphereAltitude(0.08)
          .pointsData(
            CITIES.map((city) => ({
              lat: city.lat,
              lng: city.lng,
              name: city.name,
            })),
          )
          .pointColor(() => GOLD)
          .pointRadius(0.7)
          .pointAltitude(0.01)
          .ringsData([])
          .arcsData(ARCS)
          .arcStartLat('startLat')
          .arcStartLng('startLng')
          .arcEndLat('endLat')
          .arcEndLng('endLng')
          .arcColor(() => GOLD)
          .arcAltitude(0.19)
          .arcStroke(0.5)
          .arcDashLength(0.48)
          .arcDashGap(0.14)
          .arcDashInitialGap(() => Math.random())
          .arcDashAnimateTime(reducedMotion ? 0 : 2600)
          .enablePointerInteraction(false);

        applyTheme(globe, isDarkTheme());
        globe.polygonAltitude(0.006).polygonsTransitionDuration(0);

        // Africa-centred: Lagos near the middle, London up top, Harare below.
        globe.pointOfView({ lat: 8, lng: 12, altitude: 1.85 }, 0);

        // globe.controls() is undefined until the library's own setup
        // has run, so keep trying on animation frames instead of
        // assuming it exists straight after construction.
        setStatus('waiting-controls');
        const configureControls = () => {
          if (cancelled) return;
          const controls = globe.controls();
          if (!controls) {
            requestAnimationFrame(configureControls);
            return;
          }
          controls.autoRotate = !reducedMotion;
          controls.autoRotateSpeed = 0.55;
          controls.enableZoom = false;
          controls.enablePan = false;
          setStatus('controls-ready');
        };
        configureControls();

        // Country outlines. If the fetch fails, the globe still spins as
        // a plain sphere with the gold arcs — no fallback image needed.
        setStatus('fetching-countries');
        try {
          const res = await fetch(COUNTRIES_URL);
          if (!res.ok) throw new Error(`Countries fetch: ${res.status}`);
          const countries =
            (await res.json()) as GeoJsonFeatureCollection;
          if (!cancelled) {
            globe.polygonsData(countries.features);
          }
        } catch {
          // Keep the un-outlined globe; nothing to show the user here.
        }

        if (!cancelled) {
          const canvases = hostRef.current?.querySelectorAll('canvas');
          const canvasInfo = canvases?.length
            ? `${canvases.length} canvas ${canvases[0].width}x${canvases[0].height}`
            : '0 canvas';
          setStatus(
            `ready ${hostRef.current?.clientWidth ?? 0}x${hostRef.current?.clientHeight ?? 0} sceneVisible=${globe.scene().visible} ${canvasInfo}`,
          );
          setReady(true);
        }

        // Re-colour the continents when the site theme toggles.
        observer = new MutationObserver(() => {
          if (globeRef.current) {
            applyTheme(globeRef.current, isDarkTheme());
          }
        });
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme'],
        });

        resizeObserver = new ResizeObserver(() => {
          if (globeRef.current && hostRef.current) {
            globeRef.current
              .width(hostRef.current.clientWidth)
              .height(hostRef.current.clientHeight);
          }
        });
        resizeObserver.observe(host);
      } catch (err) {
        if (!cancelled) {
          setStatus(
            `init-failed: ${err instanceof Error ? err.message : String(err)}`,
          );
          setFailed(true);
        }
      }
    };

    void init();

    return () => {
      cancelled = true;
      observer?.disconnect();
      resizeObserver?.disconnect();
      const globe = globeRef.current;
      globeRef.current = null;
      if (globe) {
        try {
          globe._destructor();
        } catch {
          // The host element is being removed anyway.
        }
      }
    };
  }, [failed]);

  if (failed) {
    return (
      <div className="relative w-full h-full" data-globe-status={status}>
        <span className="sr-only">Globe status: {status}</span>
        <img
          src="/network-globe.jpg.png"
          alt="Digital Network Concept"
          className="w-full h-full object-contain rounded-2xl drop-shadow-2xl scale-[1.15] transition-transform duration-700 hover:scale-[1.18]"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full" data-globe-status={status}>
      <span className="sr-only">Globe status: {status}</span>
      {!ready && (
        <img
          src="/network-globe.jpg.png"
          alt="Digital Network Concept"
          className="absolute inset-0 w-full h-full object-contain rounded-2xl drop-shadow-2xl scale-[1.15]"
        />
      )}
      <div
        ref={hostRef}
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
};

export default SpinningGlobe;
