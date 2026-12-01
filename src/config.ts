// ============================================
// WEBSITE CONFIGURATION 
// ============================================

// HERO SECTION IMAGE
export const HERO_IMAGE = "./images/hero_portrait_new_2.jpeg";

// HERO PHOTO REEL — slides for the homepage carousel (first slide is the current hero photo)
export interface HeroReelSlide {
  src: string;
  alt: string;
  caption: string;
  position?: string; // object-position for the cropped slide view; the lightbox always shows the full photo
}
export const HERO_REEL: HeroReelSlide[] = [
  {
    src: "./images/hero_portrait_new_2.jpeg",
    alt: "Nicholas Anakwue presenting “Tweets and the Streets” at the Alternative Futures and Popular Protest Conference, University of Manchester",
    caption: "Presenting “Tweets and the Streets” — Alternative Futures and Popular Protest Conference, University of Manchester, June 2025",
    position: "50% 50%",
  },
  {
    src: "./images/hero-reel-endsars.jpg",
    alt: "Nicholas Anakwue presenting “Reimagining Political Identity: #EndSARS and its impact on the WUNC framework” at the Digital Politics and Social Movements Workshop, University of York",
    caption: "Presenting “Reimagining Political Identity: #EndSARS and its impact on the WUNC framework” — Digital Politics and Social Movements Workshop, University of York, UK, July 2024",
    position: "85% 50%",
  },
  {
    src: "./images/hero-reel-lecture.jpg",
    alt: "Nicholas Anakwue presenting at the SGAS-VAD Conference, University of Basel",
    caption: "SGAS-VAD Conference, University of Basel, Switzerland — August 2026",
    position: "50% 50%",
  },
  {
    src: "./images/hero-reel-asa.jpg",
    alt: "Nicholas Anakwue at the African Studies Association Annual Meeting, Atlanta",
    caption: "African Studies Association Annual Meeting, Atlanta, US — November 2025",
    position: "20% 50%",
  },
  {
    src: "./images/hero-reel-policy-connect.jpg",
    alt: "Nicholas Anakwue at Portcullis House, Westminster, July 2026",
    caption: "Portcullis House, Westminster, UK — July 2026",
    position: "50% 35%",
  },
  {
    src: "./images/hero-reel-qmsu.jpg",
    alt: "Nicholas Anakwue presenting findings from the Postgraduate Consultation Group to QMSU and the Doctoral College",
    caption: "Presenting findings from PG consultation groups to QMSU and Doctoral College — July 2024",
    position: "90% 50%",
  },
];

// ABOUT SECTION IMAGE (Updated image)
export const AFRICA_IMAGE = "./images/africa.png";

// QUOTE SECTION IMAGE
export const TILLY_IMAGE = "./images/charlestilly.jpg";

// PERSONAL INFO
export const PERSONAL_INFO = {
  name: "Nicholas Anakwue",
  title: "PhD Candidate in Political Science",
  institution: "Queen Mary University of London",
  email: "n.c.anakwue@qmul.ac.uk",
};

// SOCIAL LINKS
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/nicholas-anakwue/",
  twitter: "https://x.com/dikeanakwue",
  github: "https://github.com/Nickybert",
  orcid: "https://orcid.org/0000-0002-3053-7541",
  scholar: "https://scholar.google.co.uk/citations?user=595bbdEAAAAJ&hl=en&oi=ao",
};
