import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhyChooseMe from './components/WhyChooseMe';
import AboutMe from './components/AboutMe';
import Services from './components/Services';
import KPRCalculator from './components/KPRCalculator';
import EligibilityChecker from './components/EligibilityChecker';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Articles from './components/Articles';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import FloatingWA from './components/FloatingWA';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 antialiased overflow-x-hidden selection:bg-teal-500/10 selection:text-teal-900" id="main-root">
      {/* Premium Glass Sticky Header */}
      <Navbar />

      {/* Main Single Page Sections */}
      <main className="flex-1">
        {/* Hero Area */}
        <HeroSection />

        {/* Value Proposition Grid */}
        <WhyChooseMe />

        {/* Storytelling & Trust Indicators */}
        <AboutMe />

        {/* Product / Services Grid */}
        <Services />

        {/* Mortgage Interactive Calculator */}
        <KPRCalculator />

        {/* Realtime Credit Eligibility Checker */}
        <EligibilityChecker />

        {/* Testimonials Bento Panel */}
        <Testimonials />

        {/* FAQ Accordion Section */}
        <FAQ />

        {/* KPR Knowledge Articles / Blogs */}
        <Articles />

        {/* Conversion Driver Hero Footer Banner */}
        <CTASection />
      </main>

      {/* Footer Credentials */}
      <Footer />

      {/* Persistent Floating Conversion Trigger */}
      <FloatingWA />

      {/* Sticky Bottom CTA Bar (Mobile only, triggers after Hero scroll) */}
      <StickyMobileCTA />
    </div>
  );
}
