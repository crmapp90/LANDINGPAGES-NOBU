import { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONSULTANT_PROFILE } from '../data';
import { trackCTA } from '../lib/tracking';

export default function FloatingWA() {
  const [showTooltip, setShowTooltip] = useState(false);

  // Trigger tooltip nudge on load with a slight delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000); // 4 seconds delay
    return () => clearTimeout(timer);
  }, []);

  const handleWA = () => {
    trackCTA({
      ctaId: 'floating-wa-bubble',
      label: 'Floating WhatsApp Bubble Click',
      location: 'Floating Bottom Right Corner',
      value: 1.0
    });
    const text = `Halo Mas Adi, saya ingin konsultasi mengenai rencana pengajuan KPR rumah pertama saya.`;
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      
      {/* Tooltip Nudge */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="bg-white text-slate-800 py-2.5 px-4 rounded-2xl shadow-xl border border-slate-100 max-w-[240px] relative pointer-events-none"
          >
            {/* Close button inside tooltip */}
            <div className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center text-[10px] font-bold pointer-events-auto cursor-pointer hover:bg-slate-300" onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}>
              ×
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pak Adi Online</span>
              </div>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                Tanya syarat KPR atau BI Checking sekarang via WhatsApp!
              </p>
            </div>
            {/* Tiny arrow pointing right-bottom */}
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-white border-r border-b border-slate-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Circle Button */}
      <motion.button
        onClick={handleWA}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 border border-emerald-400/20 cursor-pointer active:scale-95 transition-all relative"
        aria-label="Contact via WhatsApp"
        id="floating-wa-btn"
      >
        <MessageSquare className="w-6 sm:w-7 sm:h-7 h-6 fill-white/10" />
        
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1.5 rounded-full border border-emerald-400/30 animate-pulse-subtle pointer-events-none" />
      </motion.button>

    </div>
  );
}
