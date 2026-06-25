import { TESTIMONIALS } from '../data';
import { Star, Quote, Home, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <section id="testimoni" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-bold tracking-wider uppercase">
            <Quote className="w-3.5 h-3.5" />
            <span>Kisah Sukses Klien</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight animate-fade-in">
            Dipercaya Oleh Ratusan Pembeli Rumah Pertama
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Baca cerita perjuangan lolos akad dari nasabah yang sebelumnya kesulitan menghadapi analisis bank secara mandiri.
          </p>
        </div>

        {/* Testimonials Bento-Style Grid (3 Columns on large screens) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              key={testimonial.id}
              className="p-8 rounded-[32px] bg-white border border-slate-100 hover:border-teal-500/20 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-100 shrink-0" />
                </div>

                {/* Testimonial Core Comment */}
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>

              </div>

              {/* Client Profile Overlay */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                
                {/* Left profile info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                    <img 
                      src={testimonial.avatarUrl} 
                      alt={testimonial.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center" 
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">{testimonial.name}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold">{testimonial.role}</p>
                  </div>
                </div>

                {/* Right context tags (location / amount) */}
                <div className="text-right flex flex-col justify-end items-end">
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md">
                    <Home className="w-2.5 h-2.5" />
                    <span>{testimonial.houseLocation.split(',')[0]}</span>
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
                    {testimonial.bankPartner} • {testimonial.loanAmount.replace('KPR ', '')}
                  </span>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Quality Guarantee Seal */}
        <div className="mt-16 p-6 rounded-2xl bg-white border border-slate-100 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-center shadow-2xs">
          <ShieldCheck className="w-10 h-10 text-teal-700 shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-slate-900">Jaminan Keamanan Data Pribadi 100%</h4>
            <p className="text-xs text-slate-500 max-w-2xl">
              Seluruh data keuangan, mutasi rekening, dan SLIK OJK yang Anda kirimkan untuk proses analisis dilindungi oleh standar kerahasiaan perbankan profesional. Data tidak akan dibagikan atau dijual ke pihak ketiga manapun.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
