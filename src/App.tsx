/* src/App.tsx */
import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './sections/Hero';
import About from './sections/About';
import Quote from './sections/Quote';
import Research from './sections/Research';
import Publications from './sections/Publications';
import Books from './sections/Books';
import Conferences from './sections/Conferences';
import Engagements from './sections/Engagements';
import Contact from './sections/Contact';
import Navigation from './sections/Navigation';
import Blog from './sections/Blog';
import BlogPost from './sections/BlogPost';
import type { Route } from './lib/router';
import { routeFromHash, routeToHash } from './lib/router';

const ANIMATE_SELECTOR =
  '.animate-on-scroll, .animate-slide-left, .animate-slide-right, .animate-scale, .stagger-children';

function App() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [route, setRoute] = useState<Route>(() => routeFromHash());
  const prevRouteRef = useRef<Route>(route);

  const navigate = useCallback((to: Route) => {
    const hash = routeToHash(to);
    const url = hash
      ? `${window.location.pathname}${window.location.search}${hash}`
      : `${window.location.pathname}${window.location.search}`;
    window.history.pushState(null, '', url);
    setRoute(to);
  }, []);

  // Keep the route in sync with back/forward navigation
  useEffect(() => {
    const onPopState = () => setRoute(routeFromHash());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    // Scroll progress bar
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressRef.current) {
        progressRef.current.style.width = `${pct}%`;
      }
    };
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  // Scroll to the right place when the route changes (skipped on first
  // render so a reloaded page keeps the browser's scroll position)
  useEffect(() => {
    const prev = prevRouteRef.current;
    prevRouteRef.current = route;
    if (prev === route) return;
    if (route.view === 'home') {
      if (route.section) {
        const el = document.getElementById(route.section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0 });
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [route]);

  // Intersection Observer for scroll animations. Re-runs when the home view
  // appears, so sections still animate in after a visit to the blog.
  useEffect(() => {
    if (route.view !== 'home') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    document.querySelectorAll(ANIMATE_SELECTOR).forEach((el) => {
      if (!el.classList.contains('animate-in')) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [route]);

  return (
    <div className="relative">
      {/* Scroll progress bar */}
      <div ref={progressRef} id="scroll-progress" style={{ width: '0%' }} />

      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Navigation - this bit handles the theme toggle internally */}
      <Navigation route={route} navigate={navigate} />

      {/* Main content */}
      <main className="relative">
        {/* Home sections stay mounted so their scroll animations survive a blog visit */}
        <div className={route.view === 'home' ? undefined : 'hidden'}>
          <Hero />
          <About />
          <Quote />
          <Research />
          <Publications />
          <Books />
          <Conferences />
          <Engagements />
          <Contact />
        </div>
        {route.view === 'blog' && <Blog navigate={navigate} />}
        {route.view === 'post' && <BlogPost slug={route.slug} navigate={navigate} />}
      </main>
    </div>
  );
}

export default App;
