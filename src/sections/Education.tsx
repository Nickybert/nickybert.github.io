const Education = () => {
  return (
    <section id="education" className="relative w-full section-light py-[4vh] lg:py-[5vh] z-40 transition-colors duration-300 scroll-mt-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw]">

        <div className="section-label animate-slide-left">Education</div>

        <h2 className="animate-slide-left text-[clamp(24px,2.6vw,36px)] font-semibold text-foreground transition-colors duration-300 mb-8">
          Education
        </h2>

        <ul className="space-y-3 max-w-2xl">
          <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
            <span>
              <span className="font-medium text-foreground transition-colors duration-300">PhD, Political Science</span>
              <br />Queen Mary University of London, expected 2027
            </span>
          </li>
          <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
            <span>
              <span className="font-medium text-foreground transition-colors duration-300">MA, African and Diaspora Studies (Distinction)</span>
              <br />University of Lagos, 2021
            </span>
          </li>
          <li className="flex items-start gap-2.5 text-[14px] text-muted-foreground leading-relaxed transition-colors duration-300">
            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
            <span>
              <span className="font-medium text-foreground transition-colors duration-300">BA (Hons), Philosophy (First Class)</span>
              <br />University of Ibadan, 2015
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Education;
