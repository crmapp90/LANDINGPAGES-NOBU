import { MessageSquare, BadgeCheck, HelpCircle, ArrowUpRight } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data';
import { motion } from 'motion/react';
import { trackCTA } from '../lib/tracking';

export default function CTASection() {
  const handleWAContact = () => {
    trackCTA({
      ctaId: 'footer-main-cta',
      label: 'Final Footer WhatsApp CTA',
      location: 'Footer CTA Section',
      value: 2.0 // high intent lead
    });
    const text = `Halo Mas Adi, saya siap berkonsultasi mengenai pengajuan KPR rumah pertama saya. Tolong bantu jadwalkan sesi diskusi singkat ya. Terimakasih!`;
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Main Banner Container */}
        <div className="relative rounded-[40px] bg-gradient-to-tr from-teal-900 via-teal-800 to-slate-900 text-white p-8 sm:p-12 md:p-16 overflow-hidden shadow-2xl border border-teal-700/30">
          
          {/* Decorative backdrop blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            
            {/* Tagline Indicator */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-emerald-300 text-xs font-bold tracking-widest uppercase">
              <span>Mulai Langkah Anda Sekarang</span>
            </div>

            {/* Core copy */}
            <div className="space-y-4">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight" id="cta-headline">
                Siap Memiliki Rumah Pertama Anda?
              </h2>
              <p className="text-teal-100/90 text-base sm:text-lg max-w-2xl mx-auto" id="cta-subheadline">
                Jangan biarkan suku bunga melambung atau dokumen administrasi yang rumit menunda masa depan keluarga Anda. Dapatkan pendampingan profesional gratis sampai serah terima kunci.
              </p>
            </div>

            {/* Premium WhatsApp Core CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={handleWAContact}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-base sm:text-lg shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
                id="cta-primary-btn"
              >
                <MessageSquare className="w-5 h-5 fill-slate-950/10 group-hover:scale-110 transition-transform" />
                <span>📱 Tanya KPR Sekarang</span>
              </button>
            </div>

            {/* Three Pillar Free Commitments */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-2xl mx-auto">
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-emerald-300">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Gratis 100%</p>
                <p className="text-[10px] text-teal-200/80">Tanpa biaya jasa sepeser pun sampai akad</p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-emerald-300">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Aman & Rahasia</p>
                <p className="text-[10px] text-teal-200/80">Data keuangan dilindungi ketat bank-grade</p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-emerald-300">
                  <BadgeCheck className="w-4 h-4" />
                </div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">Nobu & Multi-Bank</p>
                <p className="text-[10px] text-teal-200/80">Fokus Bank Nobu dan opsi bank partner lainnya</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
