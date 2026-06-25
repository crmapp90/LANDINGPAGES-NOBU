import { CONSULTANT_PROFILE } from '../data';
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer() {
  const socialMedias = [
    { icon: <Facebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
    { icon: <Instagram className="w-4 h-4" />, href: '#', label: 'Instagram' },
    { icon: <Linkedin className="w-4 h-4" />, href: '#', label: 'LinkedIn' }
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWA = () => {
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}`, '_blank');
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 relative">
      
      {/* Decorative Gradient Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-teal-700 via-teal-500 to-amber-500" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Column 1: Brand & Bio (Col 5) */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6 text-emerald-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white leading-tight">
                  ADI PUTRA SN
                </span>
                <span className="text-[10px] text-teal-400 font-bold tracking-widest uppercase">
                  Pendamping Rumah Pertama Anda
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Layanan penasihat finansial KPR premium independen di Indonesia. Membantu menyusun strategi pengajuan profil, audit SLIK OJK, negosiasi suku bunga, dan pendampingan akad secara gratis.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socialMedias.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 hover:border-teal-500 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">Akses Cepat</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Beranda</a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">Keunggulan Layanan</a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-white transition-colors">Tentang Advisor</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-white transition-colors">Produk KPR</a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-white transition-colors">Simulasi Cicilan</a>
              </li>
              <li>
                <a href="#kelayakan" className="hover:text-white transition-colors">Cek Kelayakan</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours (Col 4) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">Informasi Kontak</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {CONSULTANT_PROFILE.location}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <a href={`mailto:${CONSULTANT_PROFILE.email}`} className="hover:text-white transition-colors">
                  {CONSULTANT_PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <button onClick={handleWA} className="hover:text-white transition-colors text-left font-semibold">
                  +{CONSULTANT_PROFILE.phone}
                </button>
              </li>
              <li className="flex items-start gap-3 text-slate-500 pt-2 border-t border-slate-800">
                <Clock className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Jam Operasional</p>
                  <p className="text-xs mt-0.5">{CONSULTANT_PROFILE.operationalHours}</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer & Copyright section */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} ADI PUTRA SN - Pendamping Rumah Pertama Anda. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <p className="text-[10px] text-slate-600 leading-relaxed max-w-4xl">
              Disclaimer: Seluruh logo bank dan merek perbankan merupakan hak milik eksklusif dari masing-masing entitas korporasi bank bersangkutan. Layanan kami adalah penasihat kredit independen yang berafiliasi dengan program mitra kemitraan pemasaran dari berbagai lembaga perbankan resmi yang terdaftar & diawasi oleh OJK (Otoritas Jasa Keuangan).
            </p>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-teal-500 hover:text-white text-slate-400 transition-all shrink-0 active:scale-95 group"
            title="Kembali ke Atas"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
