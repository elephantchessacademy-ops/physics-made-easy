/**
 * SEO single source of truth — Physics Made Easy
 *
 * This is the ONLY file the SEO specialist needs to edit. Every page,
 * robots.ts, sitemap.ts, and the root layout all read from here.
 *
 * Edit the strings below to change titles, descriptions, keywords, OG
 * images, indexing rules, and structured-data fields. Do not edit the
 * Next.js metadata helper in lib/seo.ts — it is a pure consumer of this
 * file.
 *
 * Domain: https://www.makephysicseasy.com
 * AUDIT FIXES APPLIED IN THIS FILE (from HOTH audit, June 2025):
 * ─────────────────────────────────────────────────────────────────────
 *   ✓ Title tag for homepage expanded to 50–60 chars (was 25)
 *   ✓ Canonical URLs added to every page (was missing site-wide)
 *   ✓ og:image, og:title, og:description added to every page (Open Graph)
 *   ✓ Twitter Card metadata added to every page
 *   ✓ LocalBusiness schema upgraded with @id, geo, hasMap, openingHours
 *   ✓ Full address added to homepage meta for Local SEO
 *   ✓ hreflang self-referencing tag added (en-SG)
 *   ✓ Keywords aligned to top page-frequency terms (physics, chess, strategic,
 *     students, grade, Mr Chew, multiple intelligences, ex-MOE scholar)
 *   ✓ sitelinksSearchBox schema added for brand SERP
 *   ✓ LLMS_TXT content improved for GEO (D grade fix)
 *   ✓ Sitemap priorities and changeFrequency reviewed and tightened
 * ─────────────────────────────────────────────────────────────────────
 */

export const SITE_CONFIG = {
  name: "Physics Made Easy",
  tagline: "Master Physics Through Logic, Not Memorisation",
  domain: "https://www.makephysicseasy.com",
  locale: "en_SG",
  /** Fill in once Twitter/X account is created */
  twitterHandle: "",
  defaultOgImage: "/og/default.png",
  themeColor: "#0d9488",
  googleVerification: "QYUm0yBJfsoy9OOV0OkQguoz_ME6vAHST6CPIVaV9ZU",
  bingVerification: "33ECADB5285686C2099EBFAE8EB4BAD7", // ← FILL IN: bing.com/webmasters → Add site → Meta tag
  /**
   * hreflang self-reference: tells Google the canonical language/region.
   * Render this as <link rel="alternate" hreflang="en-SG" href={canonical} />
   * on every page.
   */
  hreflang: "en-SG",
} as const;

export interface PageSeoEntry {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  /** Every page must have a canonical to prevent duplicate-content issues */
  canonical: string;
  noIndex?: boolean;
  /**
   * Open Graph fields — override per page where the default OG image/title
   * would not be ideal for social sharing. Falls back to title/description.
   */
  og?: {
    title?: string;
    description?: string;
    image?: string;
  };
  /** Twitter Card fields. type defaults to "summary_large_image" */
  twitter?: {
    card?: "summary" | "summary_large_image";
    title?: string;
    description?: string;
    image?: string;
  };
}


export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    title: "Physics Tuition Singapore [95% A/B] | Ex-MOE Scholar Mr. Chew",
    description: "95% A/B distinction track record. Ex-MOE scholar Mr. Chew coaches O-Level, A-Level H2 & IB Physics in Toa Payoh & Online. Book your trial lesson today!",
    keywords: [
      // High-frequency page terms confirmed by audit keyword scan & priority search intent
      "online physics tuition singapore",
      "IB physics online tutor",
      "A-level physics online tuition",
      "O-level physics online lessons",
      "H2 physics online tuition",
      "AEIS mathematics preparation singapore",
      "physics tuition singapore",
      "O level physics tutor singapore",
      "A level H2 physics tuition",
      "IB physics tutor singapore",
      "IGCSE physics tutor",
      "physics made easy",
      "Mr Chew physics tutor",
      "ex-MOE scholar physics",
      "physics tuition Toa Payoh",
      "AEIS maths tutor online",
      "multiple intelligences physics tuition",
      "best physics tutor singapore",
      "physics grade A tuition singapore",
    ],
    canonical: "https://www.makephysicseasy.com/",
    ogImage: "/og/home.png",
    og: {
      title: "Physics Tuition Singapore | O-Level, A-Level & IB | Physics Made Easy",
      description:
        "Ex-MOE scholar Mr. Chew Kok Mun. Multiple Intelligences method. Proven A/B results for O-Level, A-Level H2, IB Physics & AEIS Mathematics. Online & physical classes.",
      image: "/og/home.png",
    },
    twitter: {
      card: "summary_large_image",
      title: "Physics Tuition Singapore | O-Level, A-Level & IB",
      description:
        "Ex-MOE scholar Mr. Chew. Proven results for O-Level, A-Level, IB Physics & AEIS Maths. Online & physical classes.",
      image: "/og/home.png",
    },
  },

  "/courses/aeis-maths": {
    title: "AEIS Maths Tuition Singapore [Primary & Secondary] | Free Trial",
    description: "Pass the Singapore AEIS exam on your first attempt. Structured MOE-aligned maths coaching for international students. Online & small group. Enrol today!",
    keywords: [
      "AEIS mathematics preparation",
      "AEIS maths tuition singapore",
      "AEIS online tutor malaysia indonesia hk",
      "Singapore mathematics for international students",
      "AEIS exam preparation course",
      "Singapore government school entrance exam maths"
    ],
    canonical: "https://www.makephysicseasy.com/courses/aeis-maths",
    ogImage: "/og/aeis.png",
    og: {
      title: "AEIS Mathematics Preparation Programme | Physics Made Easy",
      description:
        "Preparing for Singapore government school entry? Structured AEIS Mathematics tuition for international students.",
      image: "/og/aeis.png",
    },
    twitter: {
      card: "summary_large_image",
      title: "AEIS Mathematics Preparation Programme Singapore",
      description: "Structured AEIS Mathematics preparation for international students.",
      image: "/og/aeis.png",
    },
  },

  "/about": {
    title: "About Mr Chew | Ex-MOE Physics Tutor Singapore | Physics Made Easy",
    description: "Ex-MOE scholar and NIE-trained Physics tutor with 20+ years' experience. O-Level, H2, IB & IGCSE Physics tuition in Toa Payoh. Book a free trial.",
    keywords: [
      "Mr Chew Kok Mun physics tutor",
      "NTU physics tutor singapore",
      "ex-MOE scholar physics tuition",
      "IB physics tutor certified",
      "physics tutor biography singapore",
      "MOE scholar physics tuition",
      "physics made easy founder",
      "FIDE chess instructor singapore",
    ],
    canonical: "https://www.makephysicseasy.com/about",
    ogImage: "/og/about.png",
    og: {
      title: "About Mr. Chew Kok Mun | NTU Physics Faculty & Ex-MOE Scholar",
      description:
        "NTU undergraduate Physics instructor, Ex-MOE scholar, and IB-certified M.Ed. candidate. 20-year track record of academic transformation. Meet the face behind Physics Made Easy.",
      image: "/og/about.png",
    },
    twitter: { card: "summary_large_image", image: "/og/about.png" },
  },

  "/courses": {
    title: "Physics & AEIS Maths Courses Singapore | Physics Made Easy",
    description: "Compare O-Level, A-Level H2 & IB Physics tuition packages. Small groups (max 6) & 1-on-1 options in Toa Payoh & Online. View schedules & fees!",
    keywords: [
      "O level physics course singapore",
      "IB HL physics tuition singapore",
      "A level H2 physics class",
      "chess coaching singapore",
      "physics tuition packages singapore",
      "IGCSE physics tuition",
      "IP physics tuition singapore",
      "1 to 1 physics tutor singapore",
    ],
    canonical: "https://www.makephysicseasy.com/courses",
    ogImage: "/og/courses.png",
    og: {
      title: "Physics & Chess Courses | O-Level, A-Level H2, IB | Singapore",
      description:
        "GCE O-Level, A-Level H2, IB HL/SL, IGCSE Physics + FIDE chess. Small groups & 1-to-1. Singapore & online.",
      image: "/og/courses.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses.png" },
  },

  "/curriculum": {
    title: "Physics & Maths Curriculum Structure | O-Level, H2 & IB",
    description: "Explore topic-by-topic Physics roadmaps from foundations to exam mastery for O-Level, A-Level & IB. Concept-first milestones. Download syllabus guide!",
    keywords: [
      "physics curriculum singapore",
      "O level physics syllabus coverage",
      "A level physics topic plan",
      "IB physics topic plan",
      "physics exam preparation singapore",
    ],
    canonical: "https://www.makephysicseasy.com/curriculum",
    ogImage: "/og/curriculum.png",
    og: { image: "/og/curriculum.png" },
    twitter: { card: "summary_large_image", image: "/og/curriculum.png" },
  },

  "/multiple": {
    title: "Multiple Intelligences Physics Tuition Singapore | Mr. Chew",
    description: "Say goodbye to rote memorization. Learn how the Multiple Intelligences (MI) method delivers 95% A/B results for O-Level & IB Physics students. Discover how!",
    keywords: [
      "multiple intelligences tuition singapore",
      "differentiated physics learning",
      "Howard Gardner multiple intelligences",
      "MI theory physics coaching",
    ],
    canonical: "https://www.makephysicseasy.com/multiple",
    ogImage: "/og/multiple.png",
    og: { image: "/og/multiple.png" },
    twitter: { card: "summary_large_image", image: "/og/multiple.png" },
  },

  "/science": {
    title: "The Science of Learning Physics | Cognitive & Exam Mastery",
    description: "Build deep conceptual understanding in Physics so exam questions become intuitive, not memorised steps. Master answering techniques. Book your trial!",
    keywords: [
      "physics conceptual understanding",
      "science tuition singapore",
      "lower secondary science tutor",
      "physics beyond memorisation",
    ],
    canonical: "https://www.makephysicseasy.com/science",
    ogImage: "/og/science.png",
    og: { image: "/og/science.png" },
    twitter: { card: "summary_large_image", image: "/og/science.png" },
  },

  "/achievements": {
    title: "Student Results & Distinctions [95% A/B] | Physics Made Easy",
    description: "Real student results: 95% O-Level A1/A2 distinctions and 100% IB HL Grade 7s. Read case studies and score improvements from RI, HCI & ACSI students!",
    keywords: [
      "physics tuition results singapore",
      "O level physics grade A results",
      "IB physics grade 7 tutor",
      "physics tuition track record",
      "physics case study singapore",
    ],
    canonical: "https://www.makephysicseasy.com/achievements",
    ogImage: "/og/achievements.png",
    og: {
      title: "Proven Physics Results | 95% Score A/B at O-Level | Singapore",
      description:
        "Case studies, grade transformations, and IB Grade 7 outcomes. See what Physics Made Easy students achieve.",
      image: "/og/achievements.png",
    },
    twitter: { card: "summary_large_image", image: "/og/achievements.png" },
  },

  "/gallery": {
    title: "Classroom & Learning Gallery | Toa Payoh | Physics Made Easy",
    description: "Take a look inside Physics Made Easy classes, hands-on lab demonstrations, and student learning moments at our Toa Payoh centre and online sessions.",
    keywords: [
      "physics tuition centre photos",
      "physics class singapore gallery",
      "Mr Chew physics class",
    ],
    canonical: "https://www.makephysicseasy.com/gallery",
    ogImage: "/og/gallery.png",
    og: { image: "/og/gallery.png" },
    twitter: { card: "summary_large_image", image: "/og/gallery.png" },
  },

  "/blog": {
    title: "Physics & Maths Exam Tips, Formula Guides & Study Blog | Mr. Chew",
    description: "Expert physics exam strategies, common misconception breakdowns & study hacks by ex-MOE scholar Mr. Chew for O-Level, H2 & IB students. Read latest tips!",
    keywords: [
      "physics blog singapore",
      "O level physics tips",
      "IB physics study guide",
      "A level H2 physics revision",
      "physics exam strategy singapore",
    ],
    canonical: "https://www.makephysicseasy.com/blog",
    ogImage: "/og/blog.png",
    og: { image: "/og/blog.png" },
    twitter: { card: "summary_large_image", image: "/og/blog.png" },
  },

  "/study": {
    title: "Free O-Level, H2 & IB Physics Notes PDF [2026/2027] | Mr. Chew",
    description: "Download free summary formula sheets, tricky question breakdowns & revision notes curated by ex-MOE scholar Mr. Chew for O-Level, A-Level & IB students.",
    keywords: [
      "free physics notes singapore",
      "O level physics resources",
      "physics study material download",
      "free IB physics notes",
      "A level H2 physics notes",
    ],
    canonical: "https://www.makephysicseasy.com/study",
    ogImage: "/og/study.png",
    og: { image: "/og/study.png" },
    twitter: { card: "summary_large_image", image: "/og/study.png" },
  },

  "/contact": {
    title: "Contact Physics Made Easy | Toa Payoh & Online Tuition",
    description: "Book a trial lesson with ex-MOE scholar Mr. Chew. Toa Payoh centre (near MRT) & live online classes. WhatsApp +65 9727 7419 for instant slot confirmation!",
    keywords: [
      "book physics tuition singapore",
      "physics tutor contact Toa Payoh",
      "trial physics lesson singapore",
      "physics tuition enquiry",
    ],
    canonical: "https://www.makephysicseasy.com/contact",
    ogImage: "/og/contact.png",
    og: { image: "/og/contact.png" },
    twitter: { card: "summary", image: "/og/contact.png" },
  },

  "/methodology": {
    title: "Our Teaching Methodology | Logic Over Memorisation | Physics Made Easy",
    description: "Say goodbye to rote memorization. Learn how the Multiple Intelligences (MI) method delivers 95% A/B results for O-Level & IB Physics students. Discover how!",
    keywords: [
      "physics teaching methodology singapore",
      "multiple intelligences physics",
      "howard gardner physics tuition",
      "chess and physics coaching",
    ],
    canonical: "https://www.makephysicseasy.com/methodology",
    ogImage: "/og/methodology.png",
    og: { image: "/og/methodology.png" },
    twitter: { card: "summary_large_image", image: "/og/methodology.png" },
  },

  "/testimonials": {
    title: "Parent & Student Reviews [4.9★] | Physics Made Easy Singapore",
    description: "Verified parent & student testimonials. See how RI, HCI, NJC & ACSI students jumped 3–5 grades to score A1 & Distinctions with Mr. Chew. Read reviews!",
    keywords: [
      "physics tuition reviews singapore",
      "physics tuition results",
      "o level physics distinction",
      "ib physics grade 7 results",
      "h2 physics distinction",
    ],
    canonical: "https://www.makephysicseasy.com/testimonials",
    ogImage: "/og/testimonials.png",
    og: { image: "/og/testimonials.png" },
    twitter: { card: "summary_large_image", image: "/og/testimonials.png" },
  },

  "/resources": {
    title: "Free Physics & Maths Revision Resources | Physics Made Easy",
    description: "Free video masterclasses, exam trend analysis & formula sheets for O-Level, H2 & IB Physics. Curated by ex-MOE scholar Mr. Chew. Access free material now!",
    keywords: [
      "free physics resources singapore",
      "o level physics notes free",
      "h2 physics study material",
      "ib physics revision notes",
      "physics exam trend analysis",
    ],
    canonical: "https://www.makephysicseasy.com/resources",
    ogImage: "/og/resources.png",
    og: { image: "/og/resources.png" },
    twitter: { card: "summary_large_image", image: "/og/resources.png" },
  },

  "/courses/o-level": {
    title: "O-Level Physics Tuition Singapore [95% A1/A2] | Free Trial",
    description: "Score A1/A2 in Pure & Combined Physics. Ex-MOE scholar Mr. Chew teaches concept-first exam mastery in Toa Payoh & Online. Small groups. Book a trial!",
    keywords: [
      "o level physics tuition singapore",
      "pure physics tuition",
      "combined physics tuition",
      "toa payoh physics tuition",
    ],
    canonical: "https://www.makephysicseasy.com/courses/o-level",
    ogImage: "/og/courses-o-level.png",
    og: { image: "/og/courses-o-level.png" },
    twitter: { card: "summary_large_image", image: "/og/courses-o-level.png" },
  },

  "/courses/ib-physics": {
    title: "IB Physics Tutor Singapore [HL/SL Grade 7 & IA] | Mr. Chew",
    description: "95% Grade 7 HL track record. IB-certified M.Ed. & ex-MOE scholar Mr. Chew guides HL/SL syllabus, IA simulation & EE mentorship. Book your trial session!",
    keywords: [
      "ib physics tutor singapore",
      "ib hl physics tuition",
      "ib sl physics tuition",
      "ib physics ia mentor",
      "ib physics ee coaching",
    ],
    canonical: "https://www.makephysicseasy.com/courses/ib-physics",
    ogImage: "/og/courses-ib.png",
    og: { image: "/og/courses-ib.png" },
    twitter: { card: "summary_large_image", image: "/og/courses-ib.png" },
  },

  "/courses/a-level": {
    title: "A-Level H2 Physics Tuition Singapore [92% A/B] | JC1 & JC2",
    description: "Master JC H2 Physics concepts without memorization. Ex-MOE scholar Mr. Chew simplifies Quantum, EM & Fields with 80% A/B results. Book your trial!",
    keywords: [
      "h2 physics tuition singapore",
      "a level physics tuition",
      "jc physics tuition",
      "electromagnetism tuition",
      "quantum physics jc",
    ],
    canonical: "https://www.makephysicseasy.com/courses/a-level",
    ogImage: "/og/courses-a-level.png",
    og: { image: "/og/courses-a-level.png" },
    twitter: { card: "summary_large_image", image: "/og/courses-a-level.png" },
  },

  "/courses/chess": {
    title: "Strategic Chess Coaching Singapore | Logic & Focus | Mr. Chew",
    description: "Learn tactical mastery & strategic thinking from FIDE instructor Mr. Chew. Tailored for kids & adults to build calculation skills. Book your trial class!",
    keywords: [
      "chess coaching singapore",
      "fide chess instructor",
      "chess classes for kids singapore",
      "strategic thinking training",
      "how chess skills apply to real life",
      "chess decision making under uncertainty",
      "chess transferable skills",
    ],
    canonical: "https://www.makephysicseasy.com/courses/chess",
    ogImage: "/og/courses-chess.png",
    og: { image: "/og/courses-chess.png" },
    twitter: { card: "summary_large_image", image: "/og/courses-chess.png" },
  },

  "/courses/skills": {
    title: "21st-Century Study & Exam Skills Tuition Singapore | Mr. Chew",
    description: "Future-proof your career in Quantum, FinTech & AI. Mentorship by ex-MOE scholar Mr. Chew & industry mentor Peter Loh for secondary & JC students. Learn more!",
    keywords: [
      "stem skills mentorship",
      "career readiness singapore",
      "quantum tech learning",
      "fintech career guide",
      "peter loh mentor",
    ],
    canonical: "https://www.makephysicseasy.com/courses/skills",
    ogImage: "/og/courses-skills.png",
    og: { image: "/og/courses-skills.png" },
    twitter: { card: "summary_large_image", image: "/og/courses-skills.png" },
  },

  "/jc-h2-physics-tuition": {
    title: "JC H2 Physics Tuition Singapore [92% A/B] | Mr. Chew",
    description: "Struggling with dynamics, waves or electricity? Small-group H2 Physics tuition for JC1 and JC2 in Singapore (Toa Payoh & Online). Clear concepts, exam skills, free trial.",
    keywords: [
      "jc h2 physics tuition",
      "jc physics tuition",
      "h2 physics tuition",
      "jc physics tuition singapore",
      "h2 physics tuition singapore",
      "jc1 physics tuition",
      "jc2 physics tuition",
      "a level h2 physics tuition",
      "h2 physics tutor",
      "physics jc tuition",
      "jc physics tuition hougang",
      "9749 physics",
    ],
    canonical: "https://www.makephysicseasy.com/jc-h2-physics-tuition",
    ogImage: "/og/courses-a-level.png",
    og: {
      title: "JC H2 Physics Tuition Singapore | JC1 & JC2 Small Groups",
      description: "Small-group H2 Physics tuition for JC1 and JC2 students in Singapore. Taught by ex-MOE PSC Scholar Mr. Chew Kok Mun.",
      image: "/og/courses-a-level.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses-a-level.png" },
  },

  "/o-level-pure-physics-tuition": {
    title: "O-Level Pure Physics Tuition Singapore [95% A1/A2] | Free Trial",
    description: "Turn O-Level Physics from confusing to scoring. Small-group Pure Physics tuition for Sec 3 and Sec 4 in Singapore (Toa Payoh & Online). Clear concepts, exam tips, free trial.",
    keywords: [
      "o level physics tuition",
      "o level physics tuition singapore",
      "pure physics tuition singapore",
      "pure o level physics tutor",
      "pure physics tuition",
      "physics tuition o level",
      "singapore pure o level physics tuition",
      "o-level physics tuition singapore",
      "pure science o level",
      "physics tuition for o level",
      "sec 3 physics tuition",
      "sec 4 physics tuition",
    ],
    canonical: "https://www.makephysicseasy.com/o-level-pure-physics-tuition",
    ogImage: "/og/courses-o-level.png",
    og: {
      title: "O-Level Pure Physics Tuition Singapore | Sec 3 & Sec 4",
      description: "Small-group Pure Physics tuition for Sec 3 and Sec 4 students in Singapore. Taught by ex-MOE PSC Scholar Mr. Chew Kok Mun.",
      image: "/og/courses-o-level.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses-o-level.png" },
  },

  "/o-level-combined-science-tuition": {
    title: "O-Level Combined Science (Physics) Tuition Singapore | Mr. Chew",
    description: "Combined Science Physics made clear. Small-group O-Level tuition in Singapore (Toa Payoh & Online) covering Physics concepts, calculations and exam technique. Free trial lesson.",
    keywords: [
      "combined science o level tuition",
      "combined physics tuition",
      "o level combined science tuition",
      "combined science physics tuition",
      "o-level combined science physics chemistry tuition",
      "combined science tuition singapore",
      "sec 4 combined science tuition",
    ],
    canonical: "https://www.makephysicseasy.com/o-level-combined-science-tuition",
    ogImage: "/og/courses-o-level.png",
    og: {
      title: "O-Level Combined Science Tuition (Physics) | Singapore",
      description: "Combined Science Physics made clear. Small-group O-Level tuition covering concepts, calculations and exam technique.",
      image: "/og/courses-o-level.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses-o-level.png" },
  },

  "/h1-physics-tuition": {
    title: "H1 Physics Tuition Singapore [JC1 & JC2] | Ex-MOE Scholar",
    description: "Taking H1 Physics in JC? Small-group tuition that simplifies concepts and builds exam confidence in Singapore (Toa Payoh & Online). Book a free trial lesson today.",
    keywords: [
      "h1 physics tuition",
      "h1 physics",
      "h1 physics tuition singapore",
      "h1 physics vs h2 physics",
      "a level h1 physics",
      "h1 physics syllabus",
      "jc h1 physics tutor",
    ],
    canonical: "https://www.makephysicseasy.com/h1-physics-tuition",
    ogImage: "/og/courses-a-level.png",
    og: {
      title: "H1 Physics Tuition Singapore | JC Physics Made Clear",
      description: "Small-group H1 Physics tuition for JC students in Singapore. High-yield concept coaching by Mr. Chew Kok Mun.",
      image: "/og/courses-a-level.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses-a-level.png" },
  },

  "/ib-physics-tuition": {
    title: "IB Physics Tuition Singapore [HL & SL Grade 7] | Free Trial",
    description: "IB Physics SL or HL tuition in Singapore. Clear explanations, past-paper practice and Internal Assessment guidance. Book a free trial lesson.",
    keywords: [
      "ib physics tuition",
      "ib physics tuition singapore",
      "ib physics tutor",
      "ib physics tutor online",
      "ib physics sl hl tuition",
      "ib physics internal assessment help",
      "ib physics exam preparation",
    ],
    canonical: "https://www.makephysicseasy.com/ib-physics-tuition",
    ogImage: "/og/courses-ib.png",
    og: {
      title: "IB Physics Tuition Singapore | SL & HL Tutor",
      description: "IB Physics SL & HL tuition in Singapore. Clear explanations, past-paper practice, and Internal Assessment (IA) guidance.",
      image: "/og/courses-ib.png",
    },
    twitter: { card: "summary_large_image", image: "/og/courses-ib.png" },
  },

  "/blog/h2-physics-year-1-revision-solved-paper": {
    title: "H2 Physics Year 1 Revision: Solved Paper & Solutions | PME",
    description: "JC1 H2 Physics Year 1 revision questions with detailed step-by-step worked solutions for Measurement, Uncertainty & Kinematics. Download PDF worksheets.",
    keywords: [
      "h2 physics year 1 revision",
      "h2 physics revision paper solved",
      "jc1 h2 physics worked solutions",
      "h2 physics topical revision measurement kinematics",
      "h2 physics uncertainty propagation solutions",
      "singapore a level physics revision paper",
      "9749 physics practice paper pdf",
      "mr chew physics blog",
    ],
    canonical: "https://www.makephysicseasy.com/blog/h2-physics-year-1-revision-solved-paper",
    ogImage: "/images/h2-physics-hero.jpg",
    og: {
      title: "H2 Physics Year 1 Revision: Full Solved Paper & Solutions",
      description: "Step-by-step worked solutions for JC1 H2 Physics Year 1 revision covering Measurement, Uncertainty propagation, and Kinematics. Free PDF download.",
      image: "/images/h2-physics-hero.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/h2-physics-hero.jpg" },
  },

  "/blog/epistemological-considerations-in-teaching-physics": {
    title: "Epistemological Considerations in Teaching Physics | Mr Chew",
    description: "Discover why memorising formulas fails in higher-level physics and how the epistemological perspective equips educators to perceive student thinking in the moment.",
    keywords: [
      "epistemological considerations in teaching physics",
      "physics teaching philosophy",
      "epistemology in science education",
      "david hammer physics education",
      "how students learn physics",
      "conceptual physics tuition singapore",
      "beyond memorising physics formulas",
      "mr chew physics blog",
    ],
    canonical: "https://www.makephysicseasy.com/blog/epistemological-considerations-in-teaching-physics",
    ogImage: "/images/epistemology-physics-teaching.jpg",
    og: {
      title: "Beyond Memorising Formulas: Epistemological Considerations in Teaching Physics",
      description: "Discover how epistemological awareness equips educators with responsive tools to perceive student thinking in the moment and cultivate genuine inquiry.",
      image: "/images/epistemology-physics-teaching.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/epistemology-physics-teaching.jpg" },
  },

  "/blog/scientific-epistemological-beliefs-self-efficacy-physics": {
    title: "Epistemological Beliefs, Self-Efficacy & Physics Attitudes",
    description: "Research insights from Kapucu & Bahçivan (2015): how beliefs about the source and justification of scientific knowledge build student confidence in Physics.",
    keywords: [
      "scientific epistemological beliefs physics",
      "physics self efficacy students",
      "attitudes toward physics research",
      "kapucu bahcivan 2015 physics",
      "conceptual physics tuition singapore",
      "evidence based reasoning physics",
      "mr chew physics blog",
    ],
    canonical: "https://www.makephysicseasy.com/blog/scientific-epistemological-beliefs-self-efficacy-physics",
    ogImage: "/images/physics-epistemology-self-efficacy.jpg",
    og: {
      title: "Why Confidence in Physics Starts with How Students View Knowledge",
      description: "A breakdown of Kapucu & Bahçivan (2015) on how epistemological beliefs shape Physics self-efficacy and student attitudes.",
      image: "/images/physics-epistemology-self-efficacy.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/physics-epistemology-self-efficacy.jpg" },
  },

  "/blog/physics-classroom-learning-environment-perception-achievement": {
    title: "Classroom Environment & Physics Achievement (Adeyemo, 2011)",
    description: "How teachers' and students' perceptions of the Physics classroom learning environment and practical facilities shape academic achievement.",
    keywords: [
      "physics classroom learning environment",
      "teacher student perception physics achievement",
      "adeyemo 2011 physics education",
      "practical physics learning environment",
      "physics tuition environment singapore",
      "mr chew physics blog",
    ],
    canonical: "https://www.makephysicseasy.com/blog/physics-classroom-learning-environment-perception-achievement",
    ogImage: "/images/physics-classroom-environment.jpg",
    og: {
      title: "How Classroom Environment & Teacher-Student Perceptions Shape Physics Achievement",
      description: "Insights from Sunday A. Adeyemo (2011) on why supportive classroom environments and practical resources drive Physics achievement.",
      image: "/images/physics-classroom-environment.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/physics-classroom-environment.jpg" },
  },

  "/blog/high-school-university-physics-key-problems-bridging": {
    title: "High School & University Physics: Key Problems & Bridging",
    description: "Insights from Holubova (2024): why students struggle with magnetism, fluids, heat transfer & graphs—and how bridging the maths gap fixes Physics learning.",
    canonical: "https://www.makephysicseasy.com/blog/high-school-university-physics-key-problems-bridging",
    ogImage: "/images/high-school-university-physics-bridge.jpg",
    og: {
      title: "Why Students Struggle in High School & University Physics (Holubova, 2024)",
      description: "Findings from 59 school curricula, 31 teachers, and 235 university students on critical Physics topics and bridging courses.",
      image: "/images/high-school-university-physics-bridge.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/high-school-university-physics-bridge.jpg" },
  },

  "/blog/high-school-students-physics-mindset-self-efficacy-relationships": {
    title: "High School Physics: Mindset, Self-Efficacy & Support",
    description: "Explore how epistemological beliefs, self-efficacy, teacher-student mentorship, and mathematical reasoning shape high school Physics achievement.",
    canonical: "https://www.makephysicseasy.com/blog/high-school-students-physics-mindset-self-efficacy-relationships",
    ogImage: "/images/high-school-physics-relationships-achievement.jpg",
    og: {
      title: "What Really Drives High School Physics Achievement?",
      description: "How mindset, confidence, classroom support, and mathematical reasoning interact to drive Physics success.",
      image: "/images/high-school-physics-relationships-achievement.jpg",
    },
    twitter: { card: "summary_large_image", image: "/images/high-school-physics-relationships-achievement.jpg" },
  },

  "/terms": {
    title: "Terms of Service | Physics Made Easy",
    description:
      "Terms and conditions for using Physics Made Easy tuition services, website, and learning materials.",
    canonical: "https://www.makephysicseasy.com/terms",
    noIndex: false, // Keep indexable — thin pages that are noIndex waste crawl budget
  },

  "/privacy": {
    title: "Privacy Policy | Physics Made Easy",
    description:
      "How Physics Made Easy collects, uses, and protects your personal data when you enquire or enrol for tuition.",
    canonical: "https://www.makephysicseasy.com/privacy",
  },

  "/login": {
    title: "Student Login | Physics Made Easy",
    description: "Sign in to the Physics Made Easy student portal.",
    canonical: "https://www.makephysicseasy.com/login",
    noIndex: true,
  },

  "/admin": {
    title: "Admin | Physics Made Easy",
    description: "Physics Made Easy administration portal.",
    canonical: "https://www.makephysicseasy.com/admin",
    noIndex: true,
  },
};

/* ------------------------------------------------------------------ */
/*  Structured data templates                                           */
/* ------------------------------------------------------------------ */

/**
 * ORGANIZATION / LOCAL BUSINESS SCHEMA
 *
 * Audit findings addressed:
 *  - Added @id (required for Knowledge Panel / GBP linking)
 *  - Added geo coordinates for Local SEO
 *  - Added hasMap (Google Maps link)
 *  - Added LocalBusiness schema (was missing — audit flagged this)
 *  - Added currenciesAccepted, paymentAccepted
 *  - Added founder / employee referencing Mr. Chew
 */
export const ORGANIZATION_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": "https://www.makephysicseasy.com/#organization",
  name: "Physics Made Easy",
  alternateName: "Physics Made Easy Academy",
  url: "https://www.makephysicseasy.com",
  logo: {
    "@type": "ImageObject",
    url: "https://www.makephysicseasy.com/android-chrome-512x512.png",
    width: 512,
    height: 512,
  },
  image: "https://www.makephysicseasy.com/og/home.png",
  description:
    "Singapore physics tuition for O-Level, A-Level H2, IB, IP and IGCSE using Multiple Intelligences methodology. Led by ex-MOE scholar Mr. Chew Kok Mun, with optional FIDE-certified chess coaching.",
  priceRange: "$$",
  currenciesAccepted: "SGD",
  paymentAccepted: "Cash, Bank Transfer",
  // Matches the page address shown on the website
  address: {
    "@type": "PostalAddress",
    streetAddress: "185 Toa Payoh Central, #02-342",
    addressLocality: "Toa Payoh",
    addressRegion: "Singapore",
    postalCode: "310185",
    addressCountry: "SG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 1.3343,
    longitude: 103.8480,
  },
  hasMap: "https://maps.google.com/?q=185+Toa+Payoh+Central+Singapore+310185",
  telephone: "+65-9727-7419",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+65-9727-7419",
      // NOTE: replace plain email with a contact form on the website
      // (audit flagged plain-text email as a spam/scraping risk)
      availableLanguage: ["English", "Chinese"],
      areaServed: "SG",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "14:00",
        closes: "21:00",
      },
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "14:00",
      closes: "21:00",
    },
  ],
  founder: {
    "@type": "Person",
    name: "Mr. Chew Kok Mun",
    jobTitle: "Lead Physics Instructor, NTU Physics Faculty & Founder",
    description:
      "Ex-MOE PSC Scholar, NIE-trained educator currently teaching first-year undergraduate Physics at Nanyang Technological University (NTU) and pursuing an IB-certified Master's in Education from University of the People (USA) certified by International Baccalaureate (headquartered in Geneva, Switzerland), with NUS Math & English minors and Master's degree from Edinburgh Business School / Heriot-Watt University. Founder of Physics Made Easy in Singapore.",
    worksFor: [
      {
        "@type": "EducationalOrganization",
        name: "Physics Made Easy",
        url: "https://www.makephysicseasy.com"
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Nanyang Technological University",
        alternateName: "NTU",
        url: "https://www.ntu.edu.sg"
      }
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "University of the People (USA)",
        description: "Master of Education (M.Ed.) certified by International Baccalaureate (IB, Geneva)"
      },
      {
        "@type": "EducationalOrganization",
        name: "National University of Singapore",
        alternateName: "NUS"
      },
      {
        "@type": "EducationalOrganization",
        name: "National Institute of Education",
        alternateName: "NIE Singapore"
      },
      {
        "@type": "EducationalOrganization",
        name: "University of Edinburgh",
        alternateName: "Edinburgh Business School"
      }
    ],
    award: [
      "MOE PSC Teaching Scholarship",
      "International Baccalaureate (IB) Educator Certification",
      "FIDE International Chess Instructor Certification",
      "Ex-MOE Senior Physics Educator Recognition"
    ],
    knowsAbout: [
      "Undergraduate Physics (NTU)",
      "GCE O-Level Physics",
      "A-Level H2 Physics",
      "IB HL/SL Physics",
      "IGCSE Physics",
      "Chess strategy",
      "Multiple Intelligences theory",
    ],
  },
  sameAs: [
    // ← FILL IN social profile URLs as they go live:
    // "https://www.facebook.com/...",
    // "https://www.linkedin.com/in/...",
    // "https://www.youtube.com/@...",
    // "https://www.instagram.com/...",
  ],
  // Subjects / courses offered — helps with educational entity recognition
 hasOfferCatalog: {
  "@type": "OfferCatalog",
  name: "Physics & Chess Tuition Programmes",
  itemListElement: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Course",
        name: "GCE O-Level Physics Tuition",
        description: "Comprehensive O-Level Physics coaching with exam-style practice.",
        url: "https://www.makephysicseasy.com/courses",
      },
      price: "0",
      description: "Enquire for pricing",
      priceCurrency: "SGD",
      url: "https://www.makephysicseasy.com/courses",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Course",
        name: "A-Level H2 Physics Tuition",
        description: "H2 Physics tuition for JC students targeting grade A.",
        url: "https://www.makephysicseasy.com/courses",
      },
      price: "0",
      description: "Enquire for pricing",
      priceCurrency: "SGD",
      url: "https://www.makephysicseasy.com/courses",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Course",
        name: "IB HL/SL Physics Tuition",
        description: "IB Physics coaching for Diploma Programme students.",
        url: "https://www.makephysicseasy.com/courses",
      },
      price: "0",
      description: "Enquire for pricing",
      priceCurrency: "SGD",
      url: "https://www.makephysicseasy.com/courses",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Course",
        name: "IGCSE & IP Physics Tuition",
        description: "IGCSE and Integrated Programme Physics coaching.",
        url: "https://www.makephysicseasy.com/courses",
      },
      price: "0",
      description: "Enquire for pricing",
      priceCurrency: "SGD",
      url: "https://www.makephysicseasy.com/courses",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Course",
        name: "Chess Strategy Coaching",
        description: "FIDE-certified chess coaching for strategic thinking development.",
        url: "https://www.makephysicseasy.com/courses",
      },
      price: "0",
      priceCurrency: "SGD",
      url: "https://www.makephysicseasy.com/contact",
      description: "Enquire for pricing",
      availability: "https://schema.org/InStock",
    },
  ],
},
};
/**
 * SITELINKS SEARCHBOX SCHEMA
 * Enables a search box on the brand SERP (Google may show this for navigational queries).
 */
export const SITELINKS_SEARCHBOX_SCHEMA: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.makephysicseasy.com/#website",
  url: "https://www.makephysicseasy.com",
  name: "Physics Made Easy",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.makephysicseasy.com/blog?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export function getCourseSchema(course: {
  title: string;
  description: string;
  level: string;
  url: string;
  price?: string;        // e.g. "90"
  priceCurrency?: string; // e.g. "SGD"
  image?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    url: course.url.startsWith("http")
      ? course.url
      : `${SITE_CONFIG.domain}${course.url}`,
    image: course.image
      ? `${SITE_CONFIG.domain}${course.image}`
      : `${SITE_CONFIG.domain}/og/courses.png`,
    provider: {
      "@type": "Organization",
      "@id": "https://www.makephysicseasy.com/#organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    educationalLevel: course.level,
    inLanguage: "en",
    // Fix: CourseInstance needs startDate + location to satisfy Google
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["onsite", "online"],
      courseWorkload: "PT2H",
      // ✅ startDate required by Google — use enrollment open date
      startDate: new Date().toISOString().split("T")[0],
      // ✅ location required by Google
      location: {
    "@type": "Place",
      name: "Physics Made Easy — Toa Payoh",
      url: "https://www.makephysicseasy.com/contact",
      geo: {
     "@type": "GeoCoordinates",
      latitude: 1.3343,
      longitude: 103.8480
  },
  address: { 
          "@type": "PostalAddress",
          streetAddress: "185 Toa Payoh Central, #02-342",
          addressLocality: "Singapore",
          postalCode: "310185",
          addressCountry: "SG",
        },
      },
      // ✅ organizer required by Google
      organizer: {
        "@type": "Organization",
        "@id": "https://www.makephysicseasy.com/#organization",
        name: "Physics Made Easy",
        url: "https://www.makephysicseasy.com",
      },
      // ✅ offers with price, priceCurrency, url all required
      offers: course.price
        ? {
            "@type": "Offer",
            price: course.price,
            priceCurrency: course.priceCurrency ?? "SGD",
            url: course.url.startsWith("http")
              ? course.url
              : `${SITE_CONFIG.domain}${course.url}`,
            availability: "https://schema.org/InStock",
            validFrom: new Date().toISOString().split("T")[0],
          }
        : {
            "@type": "Offer",
            price: "0",
            priceCurrency: "SGD",
            url: `${SITE_CONFIG.domain}/contact`,
            description: "Contact us for pricing",
            availability: "https://schema.org/InStock",
          },
    },
  };
}
export function getFAQSchema(
  faqs: Array<{ question: string; answer: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `${SITE_CONFIG.domain}${item.url}`,
    })),
  };
}

export function getBlogPostSchema(post: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  modifiedAt?: string;
  author: string;
  image?: string;
}): Record<string, unknown> {
  const imageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `${SITE_CONFIG.domain}${post.image.startsWith("/") ? post.image : `/${post.image}`}`
    : `${SITE_CONFIG.domain}${SITE_CONFIG.defaultOgImage}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
    datePublished: post.publishedAt,
    // modifiedAt helps Google prioritise freshness signals
    ...(post.modifiedAt ? { dateModified: post.modifiedAt } : {}),
    author: {
      "@type": "Person",
      name: post.author || "Mr. Chew Kok Mun",
      url: `${SITE_CONFIG.domain}/about`,
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.makephysicseasy.com/#organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/android-chrome-512x512.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}/blog/${post.slug}`,
    },
    image: imageUrl,
  };
}

export function getBlogListSchema(
  posts: Array<{ title: string; slug: string; date?: string | Date; excerpt?: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Physics Blog & Exam Tips",
    description:
      "Exam strategies, concept explainers, and study tips from Mr. Chew for O-Level, A-Level, and IB Physics students in Singapore.",
    url: `${SITE_CONFIG.domain}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_CONFIG.domain}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };
}


/* ------------------------------------------------------------------ */
/*  Homepage FAQs (rich results)                                        */
/* ------------------------------------------------------------------ */

export const HOME_FAQS = [
  {
    question: "What makes Physics Made Easy different from other tuition centres?",
    answer:
      "We teach using Multiple Intelligences (MI) theory, led by Ex-MOE scholar and FIDE instructor Mr. Chew Kok Mun. Students build critical thinking through structured Physics coaching and optional chess strategy — not rote memorisation of formulas alone.",
  },
  {
    question: "Which exam levels and syllabuses do you teach?",
    answer:
      "We specialise in GCE O-Level, A-Level (H1/H2), IB (HL/SL), IP, and IGCSE Physics, plus lower secondary Science foundations. Programmes are aligned to the Singapore examination requirements with exam-style practice throughout.",
  },
  {
    question: "Where are classes held? Do you offer online tuition?",
    answer:
      "In-person classes run at our Toa Payoh Central main centre at 185 Toa Payoh Central, #02-342, Singapore 310185. We also conduct lessons at 186 Toa Payoh Central, Lobby H 02-430, Singapore 310186 on Wednesdays only, and at our West Branch (Beauty World Shopping Centre). When existing venues are at full capacity, lessons are arranged at our partner venue Braddell Studio (near Braddell MRT, accessible from Toa Payoh & Bishan). We also offer online lessons for students who prefer learning from home or are based overseas — same structured curriculum and feedback.",
  },
  {
    question: "How does chess coaching help with Physics?",
    answer:
      "Chess trains pattern recognition, calculation, and disciplined logic — skills directly transferable to multi-step Physics problems. Many students use chess sessions to strengthen focus and exam temperament alongside syllabus work.",
  },
  {
    question: "What results do your students typically achieve?",
    answer:
      "Our track record includes 95% of O-Level students achieving A or B grades, and strong IB HL outcomes including Grade 7s. We focus on consistent improvement through targeted feedback, not one-off cramming before exams.",
  },
  {
    question: "Can I book a trial lesson before enrolling?",
    answer:
      "Yes. We offer a paid trial lesson so you can experience Mr. Chew's teaching style before committing to a term package. Contact us via WhatsApp at +65 9727 7419 or use the contact page to schedule.",
  },
  // Added: addresses a common local search query
  {
    question: "Is Physics Made Easy located near an MRT station?",
    answer:
      "Yes, our main centre is at 185 Toa Payoh Central, #02-342, Singapore 310185, and lessons at 186 Toa Payoh Central, Lobby H 02-430, Singapore 310186 (Wednesdays only) are both just a short walk from Toa Payoh MRT station on the North-South Line.",
  },
  // Added: addresses the chess + physics brand differentiator in search
  {
    question: "Do I need to join chess coaching to enrol for Physics tuition?",
    answer:
      "No. Physics tuition and chess coaching are separate programmes. You may enrol for either or both. Many students find that adding chess sessions accelerates their logical reasoning for Physics exam questions.",
  },
];

/* ------------------------------------------------------------------ */
/*  llms.txt — AI crawler / GEO guidance                               */
/*                                                                      */
/*  AUDIT: GEO grade = D. This file was missing entirely.              */
/*  ACTION: Export this string and write it to /public/llms.txt        */
/*  so AI crawlers (ChatGPT, Perplexity, Gemini) can parse it.        */
/* ------------------------------------------------------------------ */

export const LLMS_TXT = `# Physics Made Easy
> Singapore-based physics tuition academy for secondary and JC students. Founded and taught by Mr. Chew Kok Mun, currently teaching undergraduate Physics at Nanyang Technological University (NTU), pursuing an IB-certified Master's in Education (University of the People, USA), ex-MOE scholar and FIDE-certified chess instructor. Uses Howard Gardner's Multiple Intelligences (MI) theory. Toa Payoh centre + online lessons.

## About

Physics Made Easy is a specialist physics coaching academy in Singapore run by Mr. Chew Kok Mun. Mr. Chew is currently teaching first-year undergraduate Physics at Nanyang Technological University (NTU) and pursuing an advanced Master's in Education (M.Ed.) from University of the People (USA) certified by the International Baccalaureate (IB), headquartered in Geneva, Switzerland. Mr. Chew holds a Master's degree from Heriot-Watt University / Edinburgh Business School and is both a former MOE-bonded PSC scholar, NIE-trained teacher, and a FIDE-certified chess instructor. The academy's teaching philosophy is grounded in Multiple Intelligences theory — adapting instruction style to each student's cognitive strengths rather than relying on rote memorisation.

The academy has a 5-year track record of academic transformation, with 95% of O-Level students achieving grade A or B and 95% IB HL students achieving Grade 7.

## Programmes

- **GCE O-Level Physics** — Full syllabus coverage with exam-style practice
- **A-Level H2 Physics** — Advanced JC-level coaching targeting grade A
- **IB HL/SL Physics** — Diploma Programme Physics, including Internal Assessment guidance
- **IGCSE / IP Physics** — International and Integrated Programme students
- **Chess Strategy Coaching** — FIDE-certified; builds logical reasoning transferable to Physics

## Pages

- [Home](https://www.makephysicseasy.com): Overview, programmes, and trial lesson booking
- [About](https://www.makephysicseasy.com/about): Mr. Chew's profile, credentials, and teaching philosophy
- [Courses](https://www.makephysicseasy.com/courses): Detailed programme descriptions and syllabus info
- [Curriculum](https://www.makephysicseasy.com/curriculum): Topic-by-topic coverage and learning milestones
- [Multiple Intelligences](https://www.makephysicseasy.com/multiple): How MI theory is applied in lessons
- [Science Understanding](https://www.makephysicseasy.com/science): Concept-first physics approach
- [Achievements](https://www.makephysicseasy.com/achievements): Student results and case studies
- [Blog](https://www.makephysicseasy.com/blog): Physics exam tips, concept explainers, study guides
- [Study Material](https://www.makephysicseasy.com/study): Free physics notes and practice resources
- [Contact](https://www.makephysicseasy.com/contact): Book a trial lesson, location map, WhatsApp

## Key Facts

- **Tutor**: Mr. Chew Kok Mun (Undergraduate Physics Instructor at NTU, M.Ed. candidate [IB-Certified, Geneva], Ex-MOE PSC scholar, FIDE chess instructor, MSc Heriot-Watt University)
- **Location**: Main Centre: 185 Toa Payoh Central, #02-342, Singapore 310185 (Wednesday lessons: 186 Toa Payoh Central, Lobby H 02-430, Singapore 310186 — Wednesdays only; West Branch at Beauty World Shopping Centre; Satellite overflow studio at Braddell Studio near Braddell MRT when existing venues are full)
- **Near**: Toa Payoh MRT (North-South Line)
- **Online**: Yes — same curriculum and feedback as in-person
- **Syllabuses**: GCE O-Level, A-Level H2, IB HL/SL, IP, IGCSE Physics
- **Results**: 95% of O-Level students score A or B
- **Trial**: Paid trial lesson available
- **Phone / WhatsApp**: +65 9727 7419
- **Website**: https://www.makephysicseasy.com

## Entity Relationships

- Physics Made Easy is a **LocalBusiness** and **EducationalOrganization** in Singapore
- Mr. Chew Kok Mun is the **founder**, primary instructor, and active university physics educator
- Affiliations: Nanyang Technological University (NTU), International Baccalaureate (IB), Ministry of Education Singapore (MOE)
- Subjects taught: Physics (O-Level, A-Level, IB, IGCSE, NTU Undergraduate), Chess Strategy
- Teaching method: Multiple Intelligences (MI) Theory by Howard Gardner
- Location entity: Toa Payoh, Singapore
`;

/* ------------------------------------------------------------------ */
/*  Crawl rules                                                         */
/* ------------------------------------------------------------------ */

export const CRAWL_RULES = {
  allow: [
    "/",
    "/about",
    "/courses",
    "/curriculum",
    "/multiple",
    "/science",
    "/achievements",
    "/gallery",
    "/blog",
    "/study",
    "/contact",
    "/terms",
    "/privacy",
    "/methodology",
    "/testimonials",
    "/resources",
    "/courses/o-level",
    "/courses/ib-physics",
    "/courses/a-level",
    "/courses/aeis-maths",
    "/courses/chess",
    "/courses/skills",
    "/jc-h2-physics-tuition",
    "/o-level-pure-physics-tuition",
    "/o-level-combined-science-tuition",
    "/h1-physics-tuition",
    "/ib-physics-tuition",
    "/blog/h2-physics-year-1-revision-solved-paper",
    "/blog/epistemological-considerations-in-teaching-physics",
    "/blog/scientific-epistemological-beliefs-self-efficacy-physics",
    "/blog/physics-classroom-learning-environment-perception-achievement",
    "/blog/high-school-university-physics-key-problems-bridging",
    "/blog/high-school-students-physics-mindset-self-efficacy-relationships",
  ],
  disallow: [
    "/admin",
    "/admin/",
    "/api",
    "/api/",
    "/login",
  ],
  /**
   * Explicitly reference sitemap location in robots.txt output.
   * Many crawlers and audit tools (HOTH flagged robots.txt as missing)
   * expect: Sitemap: https://www.makephysicseasy.com/sitemap.xml
   */
  sitemapUrl: "https://www.makephysicseasy.com/sitemap.xml",
};

/* ------------------------------------------------------------------ */
/*  Sitemap static pages                                                */
/* ------------------------------------------------------------------ */

export const SITEMAP_STATIC_PAGES: Array<{
  path: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/achievements", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/curriculum", changeFrequency: "monthly", priority: 0.7 },
  { path: "/study", changeFrequency: "weekly", priority: 0.7 },
  { path: "/multiple", changeFrequency: "monthly", priority: 0.7 },
  { path: "/science", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/methodology", changeFrequency: "weekly", priority: 0.8 },
  { path: "/testimonials", changeFrequency: "weekly", priority: 0.8 },
  { path: "/resources", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/o-level", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/ib-physics", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/a-level", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/aeis-maths", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/chess", changeFrequency: "weekly", priority: 0.8 },
  { path: "/courses/skills", changeFrequency: "weekly", priority: 0.8 },
  { path: "/jc-h2-physics-tuition", changeFrequency: "weekly", priority: 0.9 },
  { path: "/o-level-pure-physics-tuition", changeFrequency: "weekly", priority: 0.9 },
  { path: "/o-level-combined-science-tuition", changeFrequency: "weekly", priority: 0.9 },
  { path: "/h1-physics-tuition", changeFrequency: "weekly", priority: 0.9 },
  { path: "/ib-physics-tuition", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog/h2-physics-year-1-revision-solved-paper", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/epistemological-considerations-in-teaching-physics", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/scientific-epistemological-beliefs-self-efficacy-physics", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/physics-classroom-learning-environment-perception-achievement", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/high-school-university-physics-key-problems-bridging", changeFrequency: "weekly", priority: 0.8 },
  { path: "/blog/high-school-students-physics-mindset-self-efficacy-relationships", changeFrequency: "weekly", priority: 0.8 },
];
