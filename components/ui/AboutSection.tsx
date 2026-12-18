"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Trophy, 
  CheckCircle2, 
  Sparkles, 
  Quote,
  Atom
} from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden font-sans">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* --- Left Column: Images Composition --- */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full max-w-[550px] mx-auto lg:mx-0 h-[450px] sm:h-[520px]">
              
              {/* Decorative Pattern (Dots) */}
              <div className="absolute -top-8 -right-8 w-32 h-32 opacity-10 z-0">
                <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none">
                  <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="2" className="text-teal-600" fill="currentColor" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#dots)" />
                </svg>
              </div>

              {/* Main Image (Physics Class / Mr Chew) */}
              <div className="absolute top-0 left-0 w-[75%] h-[65%] z-10">
                <img 
                  src="/mr-chew-moe-physics-tutor-toa-payoh.webp" 
                  alt="Mr. Chew teaching O-Level and H2 Physics in Toa Payoh"
                  className="w-full h-full object-cover rounded-[2rem] shadow-2xl shadow-slate-200"
                />
              </div>

              {/* Secondary Image (Chess / Strategy) */}
              <div className="absolute bottom-0 right-0 w-[65%] h-[55%] z-20">
                <div className="w-full h-full p-3 bg-white rounded-[2rem] shadow-xl">
                  <img 
                    src="student5.webp" 
                    alt="Strategic thinking with Chess"
                    className="w-full h-full object-cover rounded-[1.5rem]"
                  />
                </div>
              </div>

              {/* Floating Badge: Years of Excellence */}
              <div className="absolute bottom-12 -left-4 sm:left-0 z-30 bg-white p-4 pr-6 rounded-r-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-4 border-l-4 border-teal-500 animate-in fade-in slide-in-from-left duration-700">
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                  <Trophy className="w-6 h-6" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-slate-900">20+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Years Experience</div>
                </div>
              </div>

            </div>
          </div>

          {/* --- Right Column: Text Content --- */}
          <div className="w-full lg:w-1/2">
            
            {/* Pill Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-teal-50 border border-teal-100">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">
                About Physics Made Easy
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-[1.15]">
              Proven Teaching Methodology &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-indigo-600">
                Track Record
              </span>
            </h2>

            {/* Description Text */}
            <div className="space-y-5 text-slate-600 text-base md:text-lg leading-relaxed mb-6">
              <p>
                <strong className="text-slate-900">Mr. Chew Kok Mun (also known as Cornelius Chew)</strong> is an Ex-MOE Scholar and NIE-trained Physics educator with over 20 years of teaching experience in Singapore. He is currently pursuing his Master of Education (M.Ed. candidate, University of the People) and specialises in helping O-Level, A-Level H2, IB, and IGCSE students master Physics through logic and conceptual understanding rather than rote memorisation.
              </p>
              <p>
                Instead of forcing students to memorise dozens of disconnected formulas, Mr. Chew applies <strong className="text-slate-900">Howard Gardner&apos;s Multiple Intelligences Theory</strong> to break down complex Physics concepts into intuitive, step-by-step reasoning across Pure Physics (6091), H2 Physics (9478), and IB Physics (HL &amp; SL).
              </p>
            </div>

            {/* Toa Payoh Centre & Contextual Links */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 mb-6">
              <h2 className="text-xl font-extrabold text-slate-900">
                Toa Payoh Tuition Centre &amp; Online Classes
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Lessons are conducted in small, focused groups at our main centre (<strong>185 Toa Payoh Central, #02-342, Singapore 310185</strong>) as well as live online.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-bold">
                <Link href="/courses/o-level" className="text-teal-700 hover:underline">O-Level Physics Tuition &rarr;</Link>
                <Link href="/courses/a-level" className="text-indigo-700 hover:underline">A-Level H2 Physics Tuition &rarr;</Link>
                <Link href="/courses/ib-physics" className="text-cyan-700 hover:underline">IB Physics Tuition &rarr;</Link>
                <Link href="/achievements" className="text-slate-700 hover:underline">Student Achievements &rarr;</Link>
              </div>
            </div>

            {/* Book a Free Trial CTA */}
            <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Book a Free Trial Lesson</h2>
                <p className="text-xs text-slate-600 mt-0.5">See how logic-first Physics coaching works with Mr. Chew today.</p>
              </div>
              <Link href="/contact" className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shrink-0 transition-colors">
                Book Trial &rarr;
              </Link>
            </div>

            {/* Mission Statement Box */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-3 relative overflow-hidden border border-slate-800 shadow-xl mb-8">
              <div className="flex items-center gap-2">
                <Quote className="w-5 h-5 text-teal-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-teal-400">Our Mission</span>
              </div>
              <blockquote className="text-sm md:text-base font-semibold leading-relaxed text-slate-100 italic">
                &ldquo;Teaching is one of the few careers where your values become your daily actions. You don&rsquo;t wait years to matter—you matter immediately.&rdquo;
              </blockquote>
            </div>

            {/* Feature List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
               {[
                 "NTU Undergraduate Physics Instructor",
                 "IB-Certified M.Ed. (Geneva Framework)",
                 "Ex-MOE & NIE Trained Scholar", 
                 "FIDE Certified Chess Instructor", 
                 "Proven Track Record (95% A/B)", 
                 "Multiple Intelligences Pedagogy"
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                    <span className="text-slate-700 font-medium text-sm">{item}</span>
                 </div>
               ))}
            </div>

            {/* Founder Profile Section */}
            <div className="relative mt-8 pt-8 border-t border-slate-100">
              {/* Quote Graphic */}
              <Quote className="absolute top-6 right-0 text-slate-100 w-12 h-12 -scale-x-100" />
              
              <div className="flex items-center gap-5 relative z-10">
                <div className="relative">
                    {/* Placeholder for Mr Chew's image */}
                    <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-md ring-1 ring-slate-200">
                        <img 
                            src="/mr-chew-physics-specialist-portrait.png" 
                            alt="Mr. Chew Kok Mun, Ex-MOE Physics Tutor in Singapore"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-teal-600 rounded-full border-2 border-white flex items-center justify-center">
                        <Atom className="w-3 h-3 text-white" />
                    </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Mr. Chew Kok Mun
                  </h4>
                  <p className="text-sm font-semibold text-teal-600">
                    Founder, PSC Scholar & NTU Physics Faculty
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    M.Ed. Candidate (IB-Certified, Geneva) • Ex-MOE & NIE
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;