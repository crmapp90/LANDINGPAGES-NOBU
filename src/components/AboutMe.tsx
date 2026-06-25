import { motion } from 'motion/react';
import { Award, GraduationCap, Clock, CheckSquare, MessageSquare } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data';

export default function AboutMe() {
  const certifications = [
    "Certified Mortgage Specialist (CMS)",
    "Lembaga Sertifikasi Profesi (LSP) Perbankan Indonesia",
    "Ikatan Penasihat Kredit Pemilikan Rumah Indonesia (IPKPRI)",
    "Lisensi Perantara Perdagangan Properti Kementerian Perdagangan RI"
  ];

  const banks = [
    { name: "Bank Nobu", color: "from-blue-700 to-indigo-900", textColor: "text-white" },
    { name: "Bank lainnya", color: "from-slate-100 to-slate-200 border border-slate-300", textColor: "text-slate-700" }
  ];

  const handleWA = () => {
    const message = encodeURIComponent(`Halo Mas Adi, saya membaca profile Anda di website dan ingin berdiskusi mengenai penawaran KPR.`);
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${message}`, '_blank');
  };

  return (
    <section id="tentang" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image with Stats Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] w-full max-w-[420px] mx-auto rounded-[32px] overflow-hidden shadow-2xl bg-slate-300">
              <img 
                src={CONSULTANT_PROFILE.avatar} 
                alt="Adi Putra SN KPR Consultant at Work" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
              
              {/* Floating Experiential Stats inside Image Container */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/50 text-slate-900 space-y-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Jam Terbang</p>
                    <p className="text-sm font-extrabold text-slate-800">10+ Tahun Advisor KPR</p>
                  </div>
                </div>
                <div className="w-full h-px bg-slate-100" />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Latar Belakang</p>
                    <p className="text-sm font-extrabold text-slate-800">Senior Bank KPR SWASTA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Storytelling, Badges & Banks */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-xs font-bold tracking-wider uppercase">
                <span>Profil Profesional</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Mengenal <span className="text-teal-700">{CONSULTANT_PROFILE.name}</span>
              </h2>
              <p className="text-teal-800 font-bold text-lg sm:text-xl">
                &ldquo;Saya percaya setiap keluarga Indonesia berhak memiliki rumah impian tanpa harus bingung menghadapi proses KPR yang rumit.&rdquo;
              </p>
            </div>
 
            {/* Storytelling Content */}
            <div className="text-slate-600 space-y-4 text-base leading-relaxed">
              <p>
                Saya berkomitmen mendampingi setiap calon pembeli mulai dari konsultasi awal, simulasi cicilan, pengajuan bank, hingga proses akad selesai. Dengan pengalaman bertahun-tahun di industri perbankan dan KPR, saya mengerti betul celah-celah administrasi yang sering membuat pengajuan tertunda atau ditolak bank.
              </p>
              <p>
                Bersama saya, Anda akan mendapatkan transparansi penuh dan analisis mendalam sebelum data diajukan ke perbankan. Kita akan memformulasikan berkas dan strategi negosiasi suku bunga terbaik agar Anda bisa memiliki rumah pertama tanpa rasa cemas.
              </p>
            </div>

            {/* Certifications Checklist */}
            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-teal-700" />
                <span>Lisensi & Sertifikasi Resmi</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckSquare className="w-4 h-4 text-teal-600 mt-1 shrink-0" />
                    <span className="text-sm font-semibold text-slate-700">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bank Partners Grid */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Jaringan Bank Partner Utama</h3>
                <p className="text-xs text-slate-500 mt-1">Kami bekerjasama langsung dengan unit KPR pusat dari bank-bank nasional terkemuka:</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {banks.map((bank, index) => (
                  <div 
                    key={index} 
                    className={`px-3.5 py-1.5 rounded-lg bg-gradient-to-r ${bank.color} ${bank.textColor} text-xs font-bold shadow-sm hover:scale-105 transition-all duration-200`}
                  >
                    {bank.name}
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4">
              <button
                onClick={handleWA}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm transition-all hover:-translate-y-0.5 shadow-md shadow-teal-700/10"
              >
                <MessageSquare className="w-4 h-4 fill-white/10" />
                <span>📱 Tanya KPR Sekarang</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
