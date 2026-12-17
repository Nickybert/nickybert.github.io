import { useState } from 'react';
import { ExternalLink, ChevronDown } from 'lucide-react';

type Tab = 'publications' | 'awards' | 'talks' | 'roles';

const data = {
  publications: [
    {
      citation: 'Anakwue, N. (September 28, 2026). "Creative Capital, Transparency and Artificial Intelligence (AI): The UK’s Copyright Dilemma". Policy Connect.',
      link: 'https://policyconnect.org.uk/blog/creative-capital-transparency-and-artificial-intelligence-ai-the-uks-copyright-dilemma/',
      year: '2026',
    },
    {
      citation: 'Beach, M., Anakwue, N., Freeman-Jones, L. & Whalley, L. (October 25, 2024). "PGR students aren\'t hard to reach - and student staff can help". Wonkhe.',
      link: 'https://wonkhe.com/blogs-sus/pgr-students-arent-hard-to-reach-and-student-staff-can-help/',
      year: '2024',
    },
    {
      citation: 'Anakwue, N. (November 10, 2022). "Don\'t sleep, wake up: Monetising the creator\'s power in Africa". The Cable Nigeria News.',
      link: 'https://www.thecable.ng/dont-sleep-wake-up-monetising-the-creators-power-in-africa/',
      year: '2022',
    },
    {
      citation: 'Anakwue, N. (October 24, 2018). "Africapitalism in Nigeria and the mirage of discarding leadership excellence from national development discourse". The Nigerian Tribune Newspapers, Nigeria.',
      link: 'https://tribuneonlineng.com/africapitalism-in-nigeria-and-the-discarding-leadership-excellence-from-national-development-discourse/',
      year: '2018',
    },
    {
      citation: 'Anakwue, N. (December 8, 2015). "On the threshold: Building a new Nigeria". The Guardian Newspapers, Nigeria.',
      link: 'https://allafrica.com/stories/201512081367.html',
      year: '2015',
    },
    {
      citation: 'Anakwue, N. (July 25, 2013). "How to tackle corruption in Nigeria and the role of youths in its eradication". The Guardian Newspapers, Nigeria.',
      link: '#',
      year: '2013',
    },
  ],
  awards: [
    { text: '1st Prize Winner, LISS DTP Winter Poster Competition, LISS DTP Winter Gathering 2024.', link: 'https://liss-dtp.ac.uk/liss-dtp-winter-gathering/' },
    { text: 'Quarter Finalist, 3 Minute Thesis Award, VitaeUK National 3MT Competition 2024.' },
    { text: '1st Prize Winner, 3 Minute Thesis Award, Queen Mary University of London 2024.', link: 'https://www.qmul.ac.uk/doctoralcollege/about-us/news-and-blogs/items/3mt-faculty-finalists-and-peoples-choice-award-winner.html' },
    { text: 'Pitch Champion, QMUL, London Venture Crawl Competition 2024.' },
    { text: 'LISS DTP Studentship and International Doctoral Scholar Award — 2023.' },
  ] as { text: string; link?: string }[],
  talks: [
    'Podcast on Political Identity and Social Movement. Soro soke Podcast, 21st October, 2024.',
    'Improving student opportunity and engagement in PGR. Presentation at the Westminster Higher Education Forum Policy Conference, 15th April, 2024.',
  ],
  roles: [
    { text: 'Policy Fellow (Placement), Policy Connect (June – September 2026).', link: 'https://liss-dtp.ac.uk/placement_casestudy_nickanakwue/' },
    { text: 'Research Assistant, Centre for Governance and Democracy, DSPIR, QMUL (July 2025 – July 2026).' },
    { text: 'Member, Advisory Board, Generation Delta Project, University of Leeds, UK (May 2024 – Jan 2026).', link: 'https://generationdelta.leeds.ac.uk/advisoryboard/' },
    { text: 'Postgraduate Research Representation Assistant, Queen Mary Students\' Union (October 2023 – December 2024).', link: 'https://www.qmul.ac.uk/doctoralcollege/about-us/news-and-blogs/items/icebreaker-with-nicholas-anakwue-postgraduate-research-representation-assistant.html' },
  ] as { text: string; link?: string }[],
};

const tabLabels: { key: Tab; label: string }[] = [
  { key: 'publications', label: 'Op-Eds' },
  { key: 'awards',       label: 'Awards' },
  { key: 'talks',        label: 'Talks' },
  { key: 'roles',        label: 'Roles' },
];

const Engagements = () => {
  const [activeTab, setActiveTab] = useState<Tab>('publications');
  const [openMobile, setOpenMobile] = useState<Tab | null>('publications');

  return (
    <section id="engagements" className="relative w-full section-light py-[4vh] lg:py-[5vh] z-40 transition-colors duration-300 scroll-mt-24">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-[6vw]">
        <div className="section-label animate-slide-left">Engagements</div>
        <h2 className="animate-slide-left text-[clamp(24px,2.6vw,36px)] font-semibold text-foreground mb-8 transition-colors duration-300">
          Public Engagements
        </h2>

        <div className="max-w-6xl">
          {/* ── Desktop Tabs ────────────────────────────────── */}
          <div className="hidden sm:block">
            {/* Tab bar */}
            <div className="flex gap-0 border-b border-border mb-6 transition-colors duration-300" role="tablist">
              {tabLabels.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  role="tab"
                  aria-selected={activeTab === key}
                  className={`relative px-5 py-2.5 font-mono text-[0.63rem] tracking-[0.12em] uppercase transition-colors duration-300
                    ${activeTab === key ? 'text-[#e0a35e]' : 'text-foreground/45 hover:text-foreground/80'}`}
                >
                  {label}
                  {activeTab === key && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e0a35e] rounded-t-sm" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="animate-on-scroll animate-in space-y-3" role="tabpanel">
              {activeTab === 'publications' &&
                data.publications.map((pub, i) => (
                  <a
                    key={i}
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-base card-link group flex items-start justify-between gap-4"
                  >
                    <div className="flex-1">
                      <span className="font-mono text-[0.58rem] tracking-[0.1em] uppercase text-[#e0a35e] block mb-1.5">
                        {pub.year}
                      </span>
                      <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{pub.citation}</p>
                    </div>
                    <ExternalLink size={13} className="shrink-0 mt-1 text-foreground/20 group-hover:text-[#e0a35e] transition-colors duration-300" />
                  </a>
                ))}

              {activeTab === 'awards' &&
                data.awards.map((award, i) =>
                  award.link ? (
                    <a
                      key={i}
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-base card-link group flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-[#e0a35e]/60 shrink-0" />
                        <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{award.text}</p>
                      </div>
                      <ExternalLink size={13} className="shrink-0 mt-1 text-foreground/20 group-hover:text-[#e0a35e] transition-colors duration-300" />
                    </a>
                  ) : (
                    <div key={i} className="card-base flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#e0a35e]/60 shrink-0" />
                      <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{award.text}</p>
                    </div>
                  )
                )}

              {activeTab === 'talks' &&
                data.talks.map((talk, i) => (
                  <div key={i} className="card-base flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#e0a35e]/60 shrink-0" />
                    <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{talk}</p>
                  </div>
                ))}

              {activeTab === 'roles' &&
                data.roles.map((role, i) =>
                  role.link ? (
                    <a
                      key={i}
                      href={role.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-base card-link group flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <span className="mt-1.5 w-2 h-2 rounded-full bg-[#e0a35e]/60 shrink-0" />
                        <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{role.text}</p>
                      </div>
                      <ExternalLink size={13} className="shrink-0 mt-1 text-foreground/20 group-hover:text-[#e0a35e] transition-colors duration-300" />
                    </a>
                  ) : (
                    <div key={i} className="card-base flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-[#e0a35e]/60 shrink-0" />
                      <p className="text-[14px] text-foreground/80 leading-relaxed transition-colors duration-300">{role.text}</p>
                    </div>
                  )
                )}
            </div>
          </div>

          {/* ── Mobile Accordion ────────────────────────────── */}
          <div className="sm:hidden space-y-3 stagger-children">
            {tabLabels.map(({ key, label }) => {
              const isOpen = openMobile === key;
              return (
                <div key={key} className="bg-card rounded-lg overflow-hidden border border-border transition-colors duration-300"
                  style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                  <button
                    onClick={() => setOpenMobile(isOpen ? null : key)}
                    className="w-full flex items-center justify-between px-4 py-3.5"
                  >
                    <span className={`font-mono text-[0.63rem] tracking-[0.12em] uppercase transition-colors duration-300 ${isOpen ? 'text-[#e0a35e]' : 'text-foreground/70'}`}>
                      {label}
                    </span>
                    <ChevronDown
                      size={15}
                      className={`text-foreground/30 transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-[1200px]' : 'max-h-0'}`}>
                    <div className="px-4 pb-4 space-y-3 border-t border-border pt-3 transition-colors duration-300">
                      {key === 'publications' &&
                        data.publications.map((pub, i) => (
                          <a key={i} href={pub.link} target="_blank" rel="noopener noreferrer"
                            className="flex items-start gap-2 group">
                            <ExternalLink size={12} className="mt-0.5 shrink-0 text-[#e0a35e]/60 group-hover:text-[#e0a35e]" />
                            <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{pub.citation}</p>
                          </a>
                        ))}
                      {key === 'awards' &&
                        data.awards.map((award, i) =>
                          award.link ? (
                            <a key={i} href={award.link} target="_blank" rel="noopener noreferrer"
                              className="flex items-start gap-2 group">
                              <ExternalLink size={12} className="mt-0.5 shrink-0 text-[#e0a35e]/60 group-hover:text-[#e0a35e]" />
                              <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{award.text}</p>
                            </a>
                          ) : (
                            <div key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                              <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{award.text}</p>
                            </div>
                          )
                        )}
                      {key === 'roles' &&
                        data.roles.map((role, i) =>
                          role.link ? (
                            <a key={i} href={role.link} target="_blank" rel="noopener noreferrer"
                              className="flex items-start gap-2 group">
                              <ExternalLink size={12} className="mt-0.5 shrink-0 text-[#e0a35e]/60 group-hover:text-[#e0a35e]" />
                              <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{role.text}</p>
                            </a>
                          ) : (
                            <div key={i} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                              <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{role.text}</p>
                            </div>
                          )
                        )}
                      {key === 'talks' &&
                        data.talks.map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#e0a35e]/50 shrink-0" />
                            <p className="text-[13px] text-foreground/75 leading-relaxed transition-colors duration-300">{item}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Engagements;
