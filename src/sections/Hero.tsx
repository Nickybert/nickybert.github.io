import { Linkedin, Twitter, Github, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../config';
import HeroCarousel from '../components/HeroCarousel';
import GoogleScholarIcon from '../components/GoogleScholarIcon';

const socialLinks = [
  { icon: Linkedin,      href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: Twitter,       href: SOCIAL_LINKS.twitter,  label: 'X (Twitter)' },
  { icon: Github,        href: SOCIAL_LINKS.github,   label: 'GitHub' },
  { icon: GraduationCap, href: SOCIAL_LINKS.orcid,  label: 'ORCID' },
  { icon: GoogleScholarIcon, href: SOCIAL_LINKS.scholar, label: 'Google Scholar' },
];

const Hero = () => (
  <section className="relative w-full min-h-dvh bg-transparent transition-colors duration-300 overflow-hidden z-10">
    <div className="w-full max-w-7xl mx-auto min-h-dvh px-4 sm:px-6 lg:px-[6vw] py-10 lg:py-[8vh] flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-[5vw]">

      {/* ── Left: Text Content ─────────────────────────────────── */}
      <div className="flex flex-col order-2 lg:order-1 max-w-2xl">
        {/* Name */}
        <h1
  className="font-serif text-[clamp(38px,7.5vw,96px)] font-semibold leading-[0.88] tracking-[-0.02em] text-foreground transition-colors duration-300 mb-6"
>
          <span className="hero-word"><span>Nicholas</span></span>
          <span className="hero-word"><span>Anakwue</span></span>
        </h1>

        {/* Sub-headline */}
        <p className="hero-subheadline text-base lg:text-lg text-muted-foreground transition-colors duration-300 mb-2 max-w-md leading-relaxed">
          {PERSONAL_INFO.title},{' '}
          <span className="text-[#e0a35e] font-medium">{PERSONAL_INFO.institution}</span>
        </p>
        <p className="hero-subheadline text-sm text-muted-foreground mb-6 lg:mb-8 max-w-md" style={{ animationDelay: '0.38s' }}>
          Digital politics · Social movements · Computational social science
        </p>

        {/* CTA to drive engagement to my email */}
        <div className="hero-cta mb-6 lg:mb-8 border-l-2 border-[#e0a35e]/30 pl-4">
          <p className="text-xs text-[#e0a35e] mb-0.5 font-mono tracking-wide uppercase">Drop me a mail</p>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-sm text-foreground font-medium text-link"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>

        {/* Social icons */}
        <div className="hero-socials flex items-center gap-2.5">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={s.label}
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* ── Right: photo reel ─────────────────────────────────── */}
      <div className="w-full max-w-[240px] sm:max-w-[360px] lg:max-w-none lg:w-[36vw] lg:h-[76vh] order-1 lg:order-2 flex flex-col">
        <HeroCarousel />
      </div>

    </div>

  </section>
);

export default Hero;
