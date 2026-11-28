import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../config';

const footerLinks = [
  { label: 'About',        href: '#about' },
  { label: 'Research',     href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Engagements',  href: '#engagements' },
  { label: 'Contact',      href: '#contact' },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative w-full bg-background border-t border-border transition-colors duration-300">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw] py-8 flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-muted-foreground">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-5" aria-label="Footer">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button onClick={scrollToTop} className="icon-btn" aria-label="Back to top">
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
