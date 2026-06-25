import { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONSULTANT_PROFILE } from '../data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Keunggulan', href: '#keunggulan' },
    { name: 'Tentang Saya', href: '#tentang' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Kalkulator', href: '#kalkulator' },
    { name: 'Cek Kelayakan', href: '#kelayakan' },
    { name: 'Edukasi', href: '#edukasi' },
  ];

  const handleWAContact = () => {
    const message = encodeURIComponent(`Halo Mas Adi, saya tertarik untuk konsultasi pengajuan KPR rumah pertama saya.`);
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${message}`, '_blank');
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-4 shadow-sm border-b border-slate-100 bg-white/80 backdrop-blur-md'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-700/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-emerald-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-slate-900 tracking-tight">
                ADI PUTRA SN
              </span>
              <span className="text-[10px] text-teal-700 font-extrabold tracking-wider uppercase">
                Pendamping Rumah Pertama Anda
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6 px-4 py-2 rounded-full bg-slate-50 border border-slate-100/50">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-teal-700 transition-colors py-1 px-1"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <button
              onClick={handleWAContact}
              className="px-5 py-2.5 rounded-full bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm shadow-sm transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
              id="nav-cta-btn"
            >
              <MessageSquare className="w-4 h-4 fill-white/10" />
              <span>Konsultasi Gratis</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] bg-white z-40 lg:hidden flex flex-col justify-between p-6 border-t border-slate-100 shadow-2xl"
          >
            <div className="flex flex-col gap-4 py-4">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold text-slate-800 hover:text-teal-700 border-b border-slate-50 pb-3 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-teal-600 text-sm font-semibold">→</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-auto space-y-4">
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100">
                <p className="text-xs text-teal-800 font-semibold mb-1">Butuh Bantuan Segera?</p>
                <p className="text-xs text-slate-600">Konsultasikan kondisi BI Checking dan profil penghasilan Anda langsung ke WhatsApp.</p>
              </div>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleWAContact();
                }}
                className="w-full py-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-center flex items-center justify-center gap-3 transition-all shadow-md shadow-teal-700/10"
              >
                <MessageSquare className="w-5 h-5 fill-white/10" />
                <span>Konsultasi via WhatsApp</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
