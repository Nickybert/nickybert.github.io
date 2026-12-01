import SpinningGlobe from '../components/SpinningGlobe';

const About = () => {
  return (
    <section id="about" className="relative w-full min-h-[80vh] section-light overflow-hidden z-20 py-[5vh] lg:py-[6vh] transition-colors duration-300 scroll-mt-24">
      <div className="w-full max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-6 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10">

        {/* Globe column is 62vh wide on desktop, not a percentage: the
            globe's on-screen size is driven by its 65vh height (at the
            chosen camera distance the sphere fills ~87% of the canvas
            height), so the column must be about that wide or the sphere
            is cut off left and right. The tighter side padding and gap
            make room for it without widening the section itself. */}
        <div className="animate-slide-left w-[65vw] sm:w-[48vw] lg:w-[62vh] h-[40vh] lg:h-[65vh] shrink-0 flex items-center justify-center">
          <SpinningGlobe />
        </div>
        
        <div className="animate-slide-right w-full lg:flex-1 lg:min-w-0 max-w-2xl">
          <div className="section-label">About</div>
          
          <h2 className="text-[clamp(22px,2.2vw,30px)] font-semibold text-foreground transition-colors duration-300 mb-5">
            Digital Politics &amp; Social Movements Researcher
          </h2>

          <div className="space-y-4 text-[15px] lg:text-[15.5px] leading-[1.75] text-foreground/80 transition-colors duration-300">
            <p>
              I am a recipient of the{' '}
              <a href="https://liss-dtp.ac.uk/students/nicholas-anakwue/" target="_blank" rel="noopener noreferrer" className="text-link font-medium">
                2023 LISS DTP Studentship and International Doctoral Scholar Award
              </a>
              , by the Economic and Social Research Council (ESRC) / UK Research and Innovation (UKRI).
            </p>
            <p>
              My research sits at the intersection of computational social science, African digital politics, 
              and technology governance, a convergence that makes me equally credible in academic research, product strategy and policy analysis rooms.
            </p>
            <p>
              As an ESRC-funded PhD candidate at Queen Mary University of London, 
              I analyse large-scale social networks to understand how protest movements in Africa, 
              particularly in Nigeria and Zimbabwe, mobilise collective political identity through digital platforms. 
              My methods combine Exponential Random Graph Models, Dynamic Network Actor Models, 
              with semi-structured qualitative interviews across five actor strata, and 5-month fieldwork insights from Nigeria. 
              My theoretical contribution extends connective action theory through the lens of network architecture to a logic of collection (theorised by Gerbaudo, 2024), 
              showing how the structural shapes of digital conversation either concentrate or distribute political agency in social movements.
              Additionally, I am a member of the{' '}
              <a href="https://grand-statement.org/" target="_blank" rel="noopener noreferrer" className="text-link font-medium">
                GRAND Consortium
              </a>
              , which developed the Guidelines for Reporting About Network Data (GRAND).
            </p>
            <p>
              Before academia, I spent years designing and executing growth strategies for African tech startups in civictech, media and e-commerce, 
              and writing investment memos for seed-stage ventures. 
              I’m a{' '}
              <a href="https://certificate.givemycertificate.com/c/c88deefd-7c93-4add-a70c-d21eeb42467c" target="_blank" rel="noopener noreferrer" className="text-link font-medium">
                DreamVC LIVC Fellow
              </a>
              , a former{' '}
              <a href="https://airtable.com/appdgiHQWsqPttvCM/shruAouRkTsDEOR04/tblBVu5LGHvOow6Fe/viw8QtrhkemWqOO1z/rec2D3hzyL0YUFch8" target="_blank" rel="noopener noreferrer" className="text-link font-medium">
                Venture Partner at Republic
              </a>
              , a Pitch Champion at the London Venture Crawl, 
              and the winner of Queen Mary’s 3-Minute Thesis competition at both faculty and university levels.
              I am published in peer-reviewed journals and edited volumes from Routledge and Palgrave Macmillan, and have a paper under review at <em>Contention</em>.
              I have also presented my research at and convened panels in digital politics at conferences and seminars at the LSE, QMUL, University of Basel, Oxford, AFPP Manchester, and the African Studies Association's Annual Meeting in the US, 
              and have peer-reviewed for five international journals. 
            </p>
          </div>

          <div className="animate-on-scroll delay-2 mt-6 flex flex-wrap gap-2">
            {['#EndSARS', '#ThisFlag', 'Network Analysis', 'Connective Action', 'ERGM', 'Twitter/X', 'Tech Governance', 'AI Policy', 'DyNAM'].map((tag) => (
              <span key={tag} className="font-mono text-[0.6rem] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full border border-border text-muted-foreground bg-card transition-colors duration-300">
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
