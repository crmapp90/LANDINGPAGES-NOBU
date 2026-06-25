import { Award, Users, Handshake, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CONSULTANT_PROFILE } from '../data';

// @ts-ignore
import houseProp1 from '../assets/images/house_prop1_1782406655819.jpg';
// @ts-ignore
import houseProp2 from '../assets/images/house_prop2_1782406676369.jpg';
// @ts-ignore
import houseProp3 from '../assets/images/house_prop3_1782406697131.jpg';
// @ts-ignore
import houseProp4 from '../assets/images/house_prop4_1782406716018.jpg';

export default function WhyChooseMe() {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-teal-300" />,
      title: "Approval Rate Tinggi",
      description: "Dengan rekam jejak persetujuan KPR mencapai 98.2%, saya menganalisa riwayat BI Checking dan rasio keuangan Anda secara matang sebelum berkas masuk ke bank guna meminimalisir risiko penolakan.",
      imageUrl: houseProp1
    },
    {
      icon: <Users className="w-8 h-8 text-emerald-300" />,
      title: "Ratusan Klien Terbantu",
      description: "Lebih dari 80 keluarga Indonesia telah mempercayakan pengurusan rumah pertama mereka kepada saya. Pengalaman ini membentuk insting kuat untuk memahami kebijakan unik analis di setiap bank partner.",
      imageUrl: houseProp2
    },
    {
      icon: <Handshake className="w-8 h-8 text-amber-300" />,
      title: "Pendampingan Sampai Akad",
      description: "Jasa saya tidak berhenti pada urusan kertas saja. Saya hadir mendampingi Anda di setiap tahap: mulai dari negosiasi developer, proses penilaian (appraisal), penunjukan notaris, hingga penandatanganan akad.",
      imageUrl: houseProp3
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-sky-300" />,
      title: "100% Konsultasi Gratis",
      description: "Semua jasa konsultasi, penyusunan profil, dan pendampingan dijamin gratis 100%. Komisi profesional saya dibayarkan langsung oleh bank partner sebagai channel resmi penyaluran pembiayaan.",
      imageUrl: houseProp4
    }
  ];

  return (
    <section id="keunggulan" className="py-24 bg-white relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-96 bg-teal-50/40 rounded-r-[100px] blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-bold tracking-wider uppercase"
          >
            <span>Value Proposition</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Kenapa Mengurus KPR Melalui Saya?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base sm:text-lg"
          >
            Mengajukan KPR sendiri ke bank sering kali melelahkan, lambat, dan berisiko ditolak tanpa alasan jelas. Melalui pendampingan saya, Anda mendapatkan keuntungan maksimal.
          </motion.p>
        </div>

        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              key={index}
              className="group p-8 sm:p-10 rounded-[28px] border border-slate-800/10 shadow-sm hover:shadow-2xl transition-all duration-300 relative flex flex-col justify-between overflow-hidden min-h-[380px]"
            >
              {/* Background Image of Luxury House */}
              <div 
                className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ 
                  backgroundImage: `url(${feature.imageUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              {/* Premium dark gradient overlay for crystal-clear readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/85 to-slate-950/95 z-1" />

              <div className="space-y-6 relative z-10">
                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Text Block */}
                <div className="space-y-3">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Clickable Action Link to WhatsApp */}
              <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                <a
                  href={`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(`Halo Mas Adi, saya ingin konsultasi mengenai keunggulan: ${feature.title}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-between text-teal-300 group-hover:text-teal-400 font-bold text-sm transition-all py-1"
                >
                  <span>Konsultasikan hal ini</span>
                  <ArrowRight className="w-4 h-4 -translate-x-2 group-hover:translate-x-0 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Micro Stats Banner */}
        <div className="mt-16 p-8 rounded-[32px] bg-gradient-to-r from-teal-800 to-teal-900 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h4 className="text-xl sm:text-2xl font-bold">Punya Kasus Khusus atau Riwayat Cicilan Macet?</h4>
            <p className="text-teal-100/80 text-sm max-w-xl">Saya memiliki lisensi penasihat perbankan resmi untuk mengajukan pembelaan profil debitur pada komite kredit bank partner.</p>
          </div>
          <a
            href="#kelayakan"
            className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-sm whitespace-nowrap transition-all shadow-md shadow-amber-500/10 hover:-translate-y-0.5"
          >
            Cek Kelayakan KPR Anda
          </a>
        </div>

      </div>
    </section>
  );
}
