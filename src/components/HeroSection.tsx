import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Calculator, CheckCircle2, Users, Building, Percent } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data';
import { trackCTA } from '../lib/tracking';

// @ts-ignore
import housePrimary from '../assets/images/house_primary_1782406155573.jpg';
// @ts-ignore
import houseSecondary from '../assets/images/house_secondary_1782406172605.jpg';
// @ts-ignore
import houseTakeover from '../assets/images/house_takeover_1782406193712.jpg';
// @ts-ignore
import houseTopup from '../assets/images/house_topup_1782406217512.jpg';
// @ts-ignore
import houseSubsidi from '../assets/images/house_subsidi_1782406234985.jpg';
// @ts-ignore
import houseCustom from '../assets/images/house_custom_1782406253825.jpg';
// @ts-ignore
import houseProp1 from '../assets/images/house_prop1_1782406655819.jpg';
// @ts-ignore
import houseProp2 from '../assets/images/house_prop2_1782406676369.jpg';
// @ts-ignore
import houseProp3 from '../assets/images/house_prop3_1782406697131.jpg';
// @ts-ignore
import houseProp4 from '../assets/images/house_prop4_1782406716018.jpg';

const BACKGROUND_IMAGES = [
  housePrimary,
  houseSecondary,
  houseTakeover,
  houseTopup,
  houseSubsidi,
  houseCustom,
  houseProp1,
  houseProp2,
  houseProp3,
  houseProp4
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleWAContact = () => {
    trackCTA({
      ctaId: 'hero-primary-wa',
      label: 'Hero WhatsApp Consultation',
      location: 'Hero Section',
      value: 1.0
    });
    const message = encodeURIComponent(`Halo Mas Adi, saya ingin konsultasi mengenai simulasi KPR dan cek kemampuan kredit saya.`);
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${message}`, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-100">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${BACKGROUND_IMAGES[currentImageIndex]})` }}
          />
        </AnimatePresence>
      </div>

      {/* Premium Gradient Overlay with Soft Blur for Crystal-Clear Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/85 to-slate-50/95 backdrop-blur-[3px] z-1" />

      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none z-2" />
      <div className="absolute bottom-1/10 right-1/10 w-120 h-120 bg-amber-200/10 rounded-full blur-3xl pointer-events-none z-2" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Actions */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8"
          >
            {/* Trust Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100/80 text-teal-800 font-semibold text-xs tracking-wide"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>100% Bebas Biaya Jasa — Didanai Langsung Oleh Bank</span>
            </motion.div>

            {/* Core Titles */}
            <div className="space-y-4">
              <motion.h1 
                variants={itemVariants}
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-[-0.04em] leading-[1.05]"
                id="hero-headline"
              >
                Bantu Keluarga Anda Memiliki Rumah Impian <br />
                <span className="text-teal-700 bg-gradient-to-r from-teal-700 to-teal-500 bg-clip-text text-transparent">Tanpa Proses KPR yang Rumit</span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed"
                id="hero-subheadline"
              >
                Konsultasi gratis, simulasi cicilan, dan pendampingan penuh hingga akad rumah Anda selesai.
              </motion.p>
              
              <motion.p 
                variants={itemVariants}
                className="text-slate-600 max-w-xl text-base leading-relaxed"
              >
                Saya membantu keluarga Indonesia mendapatkan rumah impian dengan proses KPR yang lebih mudah, transparan, dan sesuai kebutuhan masing-masing.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={handleWAContact}
                className="px-8 py-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-base shadow-lg shadow-teal-700/20 hover:shadow-teal-700/30 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
                id="hero-primary-cta"
              >
                <MessageSquare className="w-5 h-5 fill-white/10 group-hover:scale-110 transition-transform" />
                <span>📱 Tanya KPR Sekarang</span>
              </button>
              
              <a
                href="#kalkulator"
                onClick={() => trackCTA({
                  ctaId: 'hero-secondary-calc',
                  label: 'Hero Secondary Calculator Jump',
                  location: 'Hero Section'
                })}
                className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 font-bold text-base shadow-sm hover:shadow transition-all hover:-translate-y-0.5 flex items-center justify-center gap-3"
                id="hero-secondary-cta"
              >
                <Calculator className="w-5 h-5 text-slate-500" />
                <span>Hitung Simulasi Cicilan</span>
              </a>
            </motion.div>

            {/* Core Trust Badges Row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2 pt-2 text-xs sm:text-sm text-slate-700 font-medium"
            >
              <div className="flex items-center gap-1.5">
                <span className="text-teal-600 font-extrabold text-base">✓</span>
                <span>Dibantu Hingga Akad Selesai</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-teal-600 font-extrabold text-base">✓</span>
                <span>Pilihan Bank Disesuaikan Kebutuhan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-teal-600 font-extrabold text-base">✓</span>
                <span>Simulasi Cicilan Gratis</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-teal-600 font-extrabold text-base">✓</span>
                <span>Konsultasi Langsung Dengan Advisor</span>
              </div>
            </motion.div>

            {/* Quick Micro-Trust Factors */}
            <motion.div 
              variants={itemVariants}
              className="pt-6 border-t border-slate-200/60 grid grid-cols-3 gap-4"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">98.2%</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Approval Rate</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">80+</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Klien Lolos Akad</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">Nobu+</p>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Mitra Utama KPR</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Premium Photo & Floating Cards */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-12 lg:mt-0">
            
            {/* Visual Anchor / Frame Accent */}
            <div className="relative w-72 sm:w-80 md:w-96 lg:w-full max-w-[400px] aspect-[4/5] rounded-[32px] bg-gradient-to-tr from-teal-700/20 to-teal-500/10 p-3 shadow-xl">
              <div className="w-full h-full rounded-[24px] overflow-hidden relative bg-slate-200 shadow-inner">
                {/* Image placeholder with premium fallbacks */}
                <img 
                  src={CONSULTANT_PROFILE.avatar} 
                  alt="Adi Putra SN KPR Consultant" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                
                {/* Tiny Floating Identity Label */}
                <div className="absolute bottom-4 left-4 right-4 glass-panel py-2.5 px-4 rounded-xl flex items-center justify-between border border-white/40">
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">{CONSULTANT_PROFILE.name}</p>
                    <p className="text-[10px] text-teal-800 font-semibold">{CONSULTANT_PROFILE.title}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-teal-700 fill-teal-100" />
                </div>
              </div>

              {/* FLOATING CARD 1: Approval Rate (Top Left) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 sm:-left-10 glass-panel p-4 rounded-2xl shadow-xl shadow-slate-900/5 border border-white max-w-[170px] pointer-events-none"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Tingkat ACC</p>
                    <p className="text-sm font-extrabold text-slate-800">98.2% Disetujui</p>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 2: Klien Terbantu (Right Middle) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/3 -right-6 sm:-right-10 glass-panel p-4 rounded-2xl shadow-xl shadow-slate-900/5 border border-white max-w-[180px] pointer-events-none"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Klien Akad</p>
                    <p className="text-sm font-extrabold text-slate-800">80+ Rumah Lolos</p>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 3: Suku Bunga Mulai (Bottom Left/Center Offset) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-6 glass-panel p-4 rounded-2xl shadow-xl shadow-slate-900/5 border border-white max-w-[190px] pointer-events-none"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Suku Bunga KPR</p>
                    <p className="text-sm font-extrabold text-slate-800">Mulai 2.99% Fixed</p>
                  </div>
                </div>
              </motion.div>

              {/* FLOATING CARD 4: Bank Partner Badges (Below Photo absolute) */}
              <motion.div
                animate={{ opacity: [0.9, 1, 0.9] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -bottom-16 right-4 sm:-right-4 glass-panel py-2.5 px-4 rounded-xl shadow-lg border border-white/60 text-center flex items-center gap-2 pointer-events-none"
              >
                <Building className="w-3.5 h-3.5 text-teal-700" />
                <span className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">Bank Nobu & Lainnya</span>
              </motion.div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
