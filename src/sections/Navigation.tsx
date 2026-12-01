import ThemeToggle from '../components/ThemeToggle';
import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../config';
import type { Route } from '../lib/router';

const navLinks = [
  { label: 'About',        href: '#about' },
  { label: 'Research',     href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'CV',           href: '/Nicholas-Anakwue-Academic-CV.pdf' },
  { label: 'Blog',             href: '#/blog' },
  { label: 'Engagements',  href: '#engagements' },
  { label: 'Contact',      href: '#contact' },
];

interface NavigationProps {
  route: Route;
  navigate: (to: Route) => void;
}

const Navigation = ({ route, navigate }: NavigationProps) => {
  const [isScrolled, setIsScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Scroll state + active section tracking (home view only)
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);

      if (route.view !== 'home') {
        setActiveSection('');
        return;
      }

      // Determine the active section
      const sectionIds = navLinks
        .filter((l) => l.href.startsWith('#') && !l.href.startsWith('#/'))
        .map((l) => l.href.slice(1));
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.view]);

  const goTo = useCallback(
    (href: string) => {
      setMobileOpen(false);
      if (href === '#/blog') {
        navigate({ view: 'blog' });
        return;
      }
      navigate({ view: 'home', section: href.slice(1) });
    },
    [navigate],
  );

  const goHome = useCallback(() => {
    setMobileOpen(false);
    navigate({ view: 'home' });
  }, [navigate]);

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-background shadow-[0_1px_0_rgba(0,0,0,0.06)] py-3'
            : // Solid on mobile: the hero photo reaches the top of the page
              // there and shows through a transparent bar, cutting across
              // the logo and theme toggle. Transparent on desktop, where
              // the photo sits well below the bar.
              'bg-background md:bg-transparent py-5'
        }`}
      >
        <div className="w-full px-5 sm:px-6 lg:px-[6vw] flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={goHome}
            className="nav-link"
          >
            {PERSONAL_INFO.name}
          </button>

          {/* Right-side Container: Groups the links, toggle, and hamburger menu */}
          <div className="flex items-center gap-3 md:gap-7">
            
            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const isExternal = link.href.startsWith('http') || link.href.endsWith('.pdf');
                const isBlogLink = link.href === '#/blog';
                const isActive = isBlogLink
                  ? route.view === 'blog' || route.view === 'post'
                  : activeSection === link.href.slice(1);
                if (isExternal) {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link inline-flex items-center"
                    >
                      {link.label}
                      <Download size={12} className="ml-1" />
                    </a>
                  );
                }
                return (
                  <button
                    key={link.label}
                    onClick={() => goTo(link.href)}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Theme Toggle: Visible on both mobile and desktop */}
            <ThemeToggle />

            {/* Mobile toggle (Hamburger Menu) */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-foreground"
              aria-label="Toggle menu"
            >
              <Menu size={22} />
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-background flex flex-col items-center justify-center
          transition-all duration-500 md:hidden ${
            mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Close button top-right */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-5 p-2 text-foreground"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>

        <nav aria-label="Mobile" className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => {
            const linkStyle = {
              transitionDelay: mobileOpen ? `${i * 0.05}s` : '0s',
            };
            const linkClass =
              'font-serif text-[clamp(28px,8vw,48px)] font-semibold text-foreground hover:text-[#e0a35e] transition-colors';
            if (link.href.startsWith('http') || link.href.endsWith('.pdf')) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className={`${linkClass} inline-flex items-center`}
                  style={linkStyle}
                >
                  {link.label}
                  <Download className="ml-3 w-[0.55em] h-[0.55em]" />
                </a>
              );
            }
            return (
              <button
                key={link.label}
                onClick={() => goTo(link.href)}
                className={linkClass}
                style={linkStyle}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <p className="absolute bottom-8 font-mono text-[0.6rem] tracking-[0.14em] uppercase text-muted-foreground">
          {PERSONAL_INFO.name}
        </p>
      </div>
    </>
  );
};

export default Navigation;
