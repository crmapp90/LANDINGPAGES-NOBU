import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data';
import { trackCTA } from '../lib/tracking';

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA only after scrolling down 400px (past hero section)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStickyContact = () => {
    trackCTA({
      ctaId: 'sticky-mobile-bottom-cta',
      label: 'Sticky Bottom Mobile CTA Click',
      location: 'Sticky Footer Bar',
      value: 1.5 // high intent lead
    });

    const message = encodeURIComponent(`Halo Mas Adi, saya tertarik untuk tanya-tanya mengenai syarat KPR dan cek kemampuan kredit saya.`);
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 block sm:hidden bg-teal-950/95 backdrop-blur-md border-t border-teal-800/60 shadow-[0_-8px_24px_rgba(15,118,110,0.15)] pb-safe"
        >
          <div className="px-5 py-3.5 flex items-center justify-between gap-4 max-w-md mx-auto">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-teal-300 font-bold uppercase tracking-wider">Konsultasi Bebas Biaya</p>
              <h4 className="text-white text-xs font-extrabold truncate">Dampingi KPR Anda Sampai Akad</h4>
            </div>
            <button
              onClick={handleStickyContact}
              className="flex-shrink-0 flex items-center gap-1.5 bg-amber-500 active:scale-95 transition-all text-slate-900 font-extrabold px-4 py-2.5 rounded-[12px] text-xs shadow-md animate-pulse"
              style={{ animationDuration: '3s' }}
            >
              <MessageSquare className="w-3.5 h-3.5 fill-slate-900" />
              <span>Tanya Syarat (Gratis)</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
