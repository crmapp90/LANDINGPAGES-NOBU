import { SERVICES, CONSULTANT_PROFILE, CUSTOM_CASE_IMAGE } from '../data';
import { Home, Key, ArrowUpRight, TrendingDown, Award, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { trackCTA } from '../lib/tracking';

export default function Services() {
  
  // Dynamic Icon Resolver Helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Home':
        return <Home className="w-6 h-6" />;
      case 'Key':
        return <Key className="w-6 h-6" />;
      case 'ArrowUpRight':
        return <ArrowUpRight className="w-6 h-6" />;
      case 'TrendingDown':
        return <TrendingDown className="w-6 h-6" />;
      case 'Award':
        return <Award className="w-6 h-6" />;
      default:
        return <HelpCircle className="w-6 h-6" />;
    }
  };

  return (
    <section id="layanan" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal-50/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-amber-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-bold tracking-wider uppercase">
              <span>Layanan Unggulan</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Solusi KPR Lengkap Sesuai Kebutuhan Finansial Anda
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Setiap debitur memiliki profil unik. Saya menyediakan opsi skema pembiayaan terlengkap untuk mempermudah perolehan rumah impian atau optimasi aset Anda.
            </p>
          </div>
          
          <div className="shrink-0">
            <a 
              href="#kelayakan"
              className="inline-flex items-center gap-2 text-teal-700 hover:text-teal-800 font-bold text-sm bg-teal-50 hover:bg-teal-100/80 px-5 py-3 rounded-xl transition-colors border border-teal-100"
            >
              <span>Bingung Pilih Mana? Cek Kelayakan KPR</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Services Grid (3 columns on desktop, adapts cleanly) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              key={service.id}
              className="relative overflow-hidden p-8 rounded-[32px] border border-slate-800/10 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between min-h-[440px] group"
            >
              {/* Background Image with Zoom on Hover */}
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ 
                  backgroundImage: `url(${service.imageUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              {/* Dark Premium Overlay for Perfect Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/85 to-slate-950/95 z-1" />

              <div className="space-y-6 relative z-10">
                
                {/* Icon & Badge Row */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl border flex items-center justify-center bg-white/10 backdrop-blur-md border-white/20 text-teal-300 shadow-sm">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-teal-200 font-bold text-[10px] tracking-wide uppercase shadow-2xs">
                    {service.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                <a
                  href={`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(`Halo Mas Adi, saya ingin konsultasi detail mengenai produk: ${service.title}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackCTA({
                    ctaId: `service-${service.id}`,
                    label: `Service Selected: ${service.title}`,
                    location: 'Services Section',
                    value: 1.0
                  })}
                  className="w-full py-3 rounded-2xl bg-white text-slate-900 hover:bg-teal-600 hover:text-white hover:border-teal-600 border border-transparent font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-slate-950/20"
                >
                  <span>Konsultasi Produk Ini</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          ))}

          {/* BONUS COMPLEMENTARY CARD (Help Desk) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.5 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="relative overflow-hidden p-8 rounded-[32px] border border-slate-800/10 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between min-h-[440px] group"
          >
            {/* Background Image with Zoom on Hover */}
            <div 
              className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-110"
              style={{ 
                backgroundImage: `url(${CUSTOM_CASE_IMAGE})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            {/* Dark Premium Overlay for Perfect Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/85 to-slate-950/95 z-1" />

            <div className="space-y-6 relative z-10">
              {/* Icon & Badge Row */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl border flex items-center justify-center bg-white/10 backdrop-blur-md border-white/20 text-amber-300 shadow-sm">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-bold text-[10px] tracking-widest uppercase shadow-2xs">
                  CUSTOM CASE
                </span>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">Butuh Pembiayaan Khusus?</h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                  Apakah Anda berprofesi sebagai freelancer, konten kreator, atau memiliki pendapatan yang bersumber dari luar negeri? Berkas Anda butuh treatment khusus dari spesialis KPR independen.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
              <a
                href={`https://wa.me/${CONSULTANT_PROFILE.phone}?text=Halo%20Mas%20Adi%2C%20saya%20punya%20kasus%20KPR%20khusus%20yang%20butuh%20solusi%20kreatif.`}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackCTA({
                  ctaId: 'service-custom-case',
                  label: 'Custom Freelancer/Abroad Case Selected',
                  location: 'Services Section',
                  value: 1.5
                })}
                className="w-full py-3 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-teal-700/10"
              >
                <span>Ajukan Kasus Khusus</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-300" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
