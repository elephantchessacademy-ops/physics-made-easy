import { getFAQSchema, HOME_FAQS } from "@/config/seo-config"
import  HeroSection  from "@/components/hero-section"
import  CoursesSection  from "@/components/events-preview"
import  DemoBookingCTA  from "@/components/demo-booking-cta"
import  TestimonialsSection  from "@/components/testimonials-section"
import  FaqSection  from "@/components/stats-section"
import  FeaturesSection  from "@/components/features-section"
import AchievementsSection from "@/components/ui/AchievementsSection"
import WhyChooseUsSection from "@/components/why-choose"
import LearningEnvironment from "@/components/ui/learning"
import PhilosophySection from "@/components/philoshophy"
import LeadInstructorSection from "@/components/lead"
import ResultsSection from "@/components/result"
import ResourcesSection from "@/components/material"
import GallerySection from "@/components/gallery"
import SuccessStories from "@/components/sucess"
import CareerGuidance from "@/components/carrier"
import CareerCompass from "@/components/carrierCompass"
import PeterLohMentorProfile from "@/components/advisor"


import AlumniSpotlight from "@/components/alumni-spotlight"
import CoachCtaSection from "@/components/ui/CoachCtaSection"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFAQSchema(HOME_FAQS)),
        }}
      />
      <main>
        <HeroSection />
        <ResultsSection />
        <WhyChooseUsSection />
        <PhilosophySection />
        <LeadInstructorSection />
        <CoachCtaSection/>
        <CoursesSection />
        <SuccessStories />
        <AlumniSpotlight />
        <TestimonialsSection />
        <ResourcesSection />
        <GallerySection />
        <FaqSection />

        {/* Why Students Jump 2-4 Grades & Programme Links */}
        <section className="py-16 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-10">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-widest border border-teal-200">
                Proven Methodology
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                Why Students Jump 2–4 Grades with Physics Made Easy
              </h2>
              <p className="text-slate-600 text-base">
                Compare rote formula drilling against Mr. Chew&apos;s Multiple Intelligences &amp; first-principles coaching across Toa Payoh and Live Online classes.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left text-sm border-collapse bg-white">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-4 font-bold">Learning Aspect</th>
                    <th className="p-4 font-bold text-slate-300">Typical Formula Drilling</th>
                    <th className="p-4 font-bold text-teal-300">Physics Made Easy (Mr. Chew)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Concept Mastery</td>
                    <td className="p-4">Memorises isolated equations without understanding when they apply</td>
                    <td className="p-4 font-medium text-teal-900 bg-teal-50/40">Builds first-principles logic so equations are derived in seconds</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Unfamiliar Exam Questions</td>
                    <td className="p-4">Panics when phrasing or context changes in Paper 2</td>
                    <td className="p-4 font-medium text-teal-900 bg-teal-50/40">Applies qualitative sense-checking &amp; structured answering keywords</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Class Size &amp; Feedback</td>
                    <td className="p-4">Large lecture halls with passive note-taking</td>
                    <td className="p-4 font-medium text-teal-900 bg-teal-50/40">Small groups (max 6) &amp; 1-to-1 targeted misconception correction</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">Typical Outcome</td>
                    <td className="p-4">Stuck at C5–C6 or U/D despite hours of TYS practice</td>
                    <td className="p-4 font-medium text-teal-900 bg-teal-50/40">95% A/B track record (O-Level A1/A2, H2 A/B, IB HL Grade 7)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-center text-xs sm:text-sm font-bold">
              <Link href="/o-level-pure-physics-tuition" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                O-Level Pure Physics
              </Link>
              <Link href="/o-level-combined-science-tuition" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                Combined Science Physics
              </Link>
              <Link href="/jc-h2-physics-tuition" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                JC H2 Physics (9478)
              </Link>
              <Link href="/h1-physics-tuition" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                JC H1 Physics
              </Link>
              <Link href="/ib-physics-tuition" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                IB Physics HL &amp; SL
              </Link>
              <Link href="/courses/o-level" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                O-Level Course Details
              </Link>
              <Link href="/courses/a-level" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                A-Level Course Details
              </Link>
              <Link href="/courses/aeis-maths" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                AEIS Maths Prep
              </Link>
              <Link href="/study" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                Free Physics Notes PDF
              </Link>
              <Link href="/testimonials" className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-500 text-slate-800 hover:text-teal-700 transition-colors">
                4.9★ Parent Reviews
              </Link>
            </div>
          </div>
        </section>

        <DemoBookingCTA />
      </main>
    </div>
  )
}
