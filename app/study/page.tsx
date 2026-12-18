"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Youtube, 
  FileText, 
  Download, 
  ExternalLink, 
  BookOpen, 
  Loader2, 
  Search,
  Video,
  Facebook,
  PlayCircle
} from "lucide-react";
import { getStudyMaterials } from "@/app/actions/adminActions"; // Import your Server Action
import PageBanner from "@/components/pageBanner"; // Ensure you have this component from previous steps

export default function StudyMaterialsPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'Video' | 'PDF'>('Video');
  const [searchTerm, setSearchTerm] = useState("");

  // --- Fetch Data on Load ---
  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getStudyMaterials();
        setMaterials(data);
      } catch (error) {
        console.error("Failed to load study materials", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // --- Filter Logic ---
  const filteredData = materials.filter(item => {
    const matchesTab = item.type === activeTab;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // --- Helper: Extract YouTube ID ---
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  return (
    <main className="bg-slate-50 min-h-screen font-sans">
      
      {/* Reusable Page Banner */}
      <PageBanner />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl -mt-10 relative z-20 pb-20">
        
        {/* --- Featured Strategic Masterclass Banner --- */}
        <div className="mb-10 p-6 md:p-8 rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white border border-indigo-900/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
              <Facebook className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-500/20">
                <PlayCircle size={12} /> World Economic Forum · Chess & Strategic Thinking
              </div>
              <h3 className="text-lg md:text-xl font-black text-white leading-tight">
                Grandmaster Yifan Hou: Finding The Right Move in Life & STEM
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed italic">
                &ldquo;Sometimes the best move does not equal a perfect outcome. Sometimes there are no best moves, but the one that suits you the most.&rdquo;
              </p>
            </div>
          </div>
          <a
            href="https://www.facebook.com/share/v/1De6NoMrez/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-widest flex items-center gap-2 shrink-0 transition-all shadow-lg hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <span>Watch on Facebook</span>
            <ExternalLink size={14} />
          </a>
        </div>

        {/* --- Controls Container --- */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          {/* Tabs */}
          <div className="bg-white p-1.5 rounded-full shadow-lg border border-slate-100 flex order-2 md:order-1">
            <button 
              onClick={() => setActiveTab('Video')}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === 'Video' 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Youtube size={18} /> Video Lectures
            </button>
            <button 
              onClick={() => setActiveTab('PDF')}
              className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === 'PDF' 
                  ? 'bg-teal-600 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <FileText size={18} /> Notes & PDFs
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72 order-1 md:order-2">
             <input 
               type="text" 
               placeholder={`Search ${activeTab === 'Video' ? 'videos' : 'notes'}...`}
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all placeholder:text-slate-400 shadow-sm"
             />
             <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* --- Content Grid --- */}
        {loading ? (
          <div className="flex justify-center items-center py-20 min-h-[400px]">
            <Loader2 className="w-12 h-12 text-teal-600 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                >
                  
                  {activeTab === 'Video' ? (
                    // === VIDEO CARD ===
                    <>
                      <div className="relative aspect-video bg-black">
                        {getYouTubeId(item.link) ? (
                          <iframe 
                            src={`https://www.youtube.com/embed/${getYouTubeId(item.link)}`}
                            className="w-full h-full"
                            allowFullScreen
                            title={item.title}
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full text-white/50 text-xs gap-2">
                            <Video size={24} />
                            Video Unavailable
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="mb-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded inline-block
                            ${item.category === 'Physics' ? 'bg-teal-50 text-teal-700' : 
                              item.category === 'Chess' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700'}
                          `}>
                            {item.category}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-lg mb-2 line-clamp-2 leading-tight">
                          {item.title}
                        </h3>
                        <div className="mt-auto pt-4 border-t border-slate-50">
                          <a 
                            href={item.link} 
                            target="_blank" 
                            className="text-sm font-bold text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors"
                          >
                            Watch on YouTube <ExternalLink size={12} />
                          </a>
                        </div>
                      </div>
                    </>
                  ) : (
                    // === PDF CARD ===
                    <div className="p-8 flex flex-col h-full relative overflow-hidden">
                      {/* Decorative Background Icon */}
                      <FileText className="absolute -bottom-4 -right-4 w-32 h-32 text-slate-50 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                      
                      <div className="flex items-start justify-between mb-6 relative z-10">
                        <div className="w-14 h-14 bg-teal-50 border border-teal-100 rounded-2xl flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-sm">
                          <FileText size={28} />
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border
                          ${item.category === 'Physics' ? 'bg-teal-50 text-teal-700 border-teal-100' : 
                            item.category === 'Chess' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-50 text-slate-700 border-slate-100'}
                        `}>
                          {item.category}
                        </span>
                      </div>
                      
                      <h3 className="font-bold text-slate-900 text-xl mb-2 relative z-10 leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 mb-8 flex-1 relative z-10">
                        High-quality study notes available for instant download.
                      </p>
                      
                      <a 
                        href={item.link} 
                        target="_blank" 
                        className="mt-auto w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-600 transition-all shadow-lg hover:shadow-teal-500/20 relative z-10"
                      >
                        <Download size={18} /> Download PDF
                      </a>
                    </div>
                  )}

                </div>
              ))
            ) : (
              // === EMPTY STATE ===
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <BookOpen size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">No materials found</h3>
                <p className="text-slate-500">
                  We couldn't find any {activeTab === 'Video' ? 'videos' : 'documents'} matching "{searchTerm}".
                </p>
                <button 
                  onClick={() => setSearchTerm("")} 
                  className="mt-4 text-teal-600 font-bold text-sm hover:underline"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}

        {/* --- Structured Syllabus Study Guide (SEO & Level Navigation) --- */}
        <section className="mt-20 bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm space-y-10">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest mb-3 border border-teal-200">
              Curated by Ex-MOE PSC Scholar Mr. Chew
            </span>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed">
              Every study guide, formula summary sheet, and worked solution in our library is built around{" "}
              <strong>first-principles understanding</strong> rather than blind memorisation. Explore our level-specific notes below to strengthen your conceptual foundations before major school tests and national examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="text-xl font-black text-slate-900">
                O-Level Physics (6091) Notes &amp; Formula Sheets
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Designed for Secondary 3 and Secondary 4 Pure Physics and Combined Science students, our O-Level notes break down Kinematics, Dynamics, Thermal Physics, Waves, Light, and Electromagnetism using clear visual diagrams and step-by-step answering templates. Instead of memorising disconnected equations, you learn why each law applies and how to avoid common SEAB Paper 1 and Paper 2 marking traps.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                <Link href="/courses/o-level" className="text-teal-700 hover:underline">
                  O-Level Physics Course &rarr;
                </Link>
                <Link href="/o-level-pure-physics-tuition" className="text-indigo-700 hover:underline">
                  Pure Physics Tuition &rarr;
                </Link>
                <Link href="/o-level-combined-science-tuition" className="text-slate-700 hover:underline">
                  Combined Science Physics &rarr;
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="text-xl font-black text-slate-900">
                A-Level H2 Physics (9478 / 9749) Worked Solutions
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Junior College Physics requires a sharp jump in mathematical rigour, uncertainty propagation, and multi-topic synthesis. Our JC1 and JC2 revision packs cover Measurement, Circular Motion, Gravitational and Electric Fields, Electromagnetic Induction, and Quantum Physics—complete with full worked solutions showing exact phrasing and derivation steps expected by Cambridge examiners.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                <Link href="/blog/h2-physics-year-1-revision-solved-paper" className="text-teal-700 hover:underline">
                  H2 Year 1 Solved Paper PDF &rarr;
                </Link>
                <Link href="/jc-h2-physics-tuition" className="text-indigo-700 hover:underline">
                  JC H2 Physics Tuition &rarr;
                </Link>
                <Link href="/h1-physics-tuition" className="text-slate-700 hover:underline">
                  H1 Physics Tuition &rarr;
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="text-xl font-black text-slate-900">
                IB Physics (HL &amp; SL) Study Guides &amp; IA Checklists
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tailored for International Baccalaureate Diploma students aiming for Grade 6 or 7, these guides clarify IB command terms, data-based Paper 1B/Paper 2 analysis, and Internal Assessment (IA) methodology. Learn how to structure research questions, propagate experimental uncertainties accurately, and connect HL extension topics like Wave Phenomena and Quantum Mechanics back to core principles.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                <Link href="/courses/ib-physics" className="text-teal-700 hover:underline">
                  IB Physics Programme &rarr;
                </Link>
                <Link href="/ib-physics-tuition" className="text-indigo-700 hover:underline">
                  IB HL &amp; SL Tuition &rarr;
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <h2 className="text-xl font-black text-slate-900">
                AEIS Mathematics Practice &amp; Problem-Solving Guides
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Preparing for Singapore government school admission through the AEIS examination? Our AEIS Mathematics resources train international students in Primary 2–5 and Secondary 1–3 on MOE heuristics, model drawing, algebraic reasoning, and IQ-style pattern recognition under timed exam conditions.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs font-bold">
                <Link href="/courses/aeis-maths" className="text-teal-700 hover:underline">
                  AEIS Maths Preparation &rarr;
                </Link>
                <Link href="/resources" className="text-indigo-700 hover:underline">
                  More Revision Resources &rarr;
                </Link>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-teal-950 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-black text-white">Need Help Applying These Notes to Exam Questions?</h3>
              <p className="text-slate-300 text-sm mt-1">
                Book a trial lesson with Mr. Chew in Toa Payoh or Live Online to diagnose weak topics and build exam confidence.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm transition-all"
              >
                Book a Trial Lesson
              </Link>
              <a
                href="https://wa.me/6597277419"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all"
              >
                WhatsApp +65 9727 7419
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}