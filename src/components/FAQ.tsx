import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { CONSULTANT_PROFILE } from '../data';
import { trackCTA } from '../lib/tracking';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: "Apakah konsultasi KPR ini benar-benar gratis?",
    answer: "Ya, 100% gratis tanpa biaya tersembunyi apa pun. Komitmen saya adalah mendampingi keluarga muda Indonesia mendapatkan persetujuan KPR terbaik dengan transparan. Saya bekerja sama dengan jaringan bank partner resmi sehingga Anda tidak dikenakan biaya tambahan sepeser pun."
  },
  {
    question: "Berapa lama proses persetujuan KPR hingga siap Akad?",
    answer: "Secara rata-rata, proses memakan waktu 14 hingga 30 hari kerja. Kecepatan ini sangat bergantung pada kelengkapan berkas yang Anda kirimkan serta antrean penilaian aset (appraisal) dari pihak bank. Dengan analisis pra-checking berkas yang ketat dari saya, kita bisa memangkas waktu revisi berkas di level analis."
  },
  {
    question: "Apa saja dokumen wajib yang perlu saya siapkan?",
    answer: "Untuk Karyawan, siapkan KTP, Kartu Keluarga, NPWP, Slip Gaji 3 bulan terakhir, Rekening Koran 3 bulan, dan Surat Keterangan Kerja (SKK). Untuk Wiraswasta/ASN/Profesional, dibutuhkan dokumen tambahan seperti legalitas usaha (NIB/SIUP), laporan keuangan sederhana, serta rekening koran usaha 6 bulan terakhir. Semua berkas dianalisis terlebih dahulu oleh saya sebelum masuk ke bank."
  },
  {
    question: "Bagaimana jika riwayat kredit atau BI Checking (SLIK OJK) saya bermasalah?",
    answer: "Jangan berkecil hati dahulu. Kami akan melakukan pra-checking SLIK OJK secara tertutup. Jika ditemukan tunggakan lama atau status kolektibilitas bermasalah akibat tunggakan minor yang terlupakan (kartu kredit/pinjol), saya akan membimbing Anda menyelesaikannya secara legal dengan surat keterangan lunas agar reputasi Anda kembali bersih di mata sistem analis perbankan."
  },
  {
    question: "Apakah saya bisa mengajukan Take Over KPR dari bank lama?",
    answer: "Sangat bisa. Kami akan melakukan kalkulasi finansial komparatif terlebih dahulu untuk membandingkan denda pinalti bank lama dengan keuntungan penghematan bunga baru. Jika hitungannya menguntungkan dan menghemat cicilan bulanan hingga puluhan juta rupiah, saya akan bantu memproses pemindahan ke bank baru dengan bunga promo terbaik."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
    trackCTA({
      ctaId: `faq-toggle-${index}`,
      label: `FAQ Expand: ${FAQ_DATA[index].question.substring(0, 30)}...`,
      location: 'FAQ Section'
    });
  };

  const handleContactClick = () => {
    trackCTA({
      ctaId: 'faq-contact-cta',
      label: 'FAQ Section WA Consultation',
      location: 'FAQ Section',
      value: 1.0
    });
    const message = encodeURIComponent(`Halo Mas Adi, saya membaca halaman FAQ dan ingin bertanya lebih lanjut mengenai pengajuan KPR.`);
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${message}`, '_blank');
  };

  // Structured Data (JSON-LD) dynamically rendered for perfect Google Rich Snippet support
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_DATA.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Dynamic SEO JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-teal-700 bg-teal-50 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-3 border border-teal-200/50 shadow-sm">
            Tanya Jawab KPR
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-slate-600 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Menjawab segala keraguan Anda mengenai regulasi perbankan, proses administrasi, dan rahasia sukses persetujuan KPR.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white border rounded-[20px] transition-all duration-300 overflow-hidden shadow-sm ${
                  isOpen ? 'border-teal-500 ring-2 ring-teal-500/10' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-colors duration-300 ${isOpen ? 'text-teal-600' : 'text-slate-400'}`} />
                    <span className="font-bold text-slate-800 text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-teal-50 text-teal-600' : 'bg-slate-50 text-slate-400'}`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Dynamic conversion nudge card */}
        <div className="mt-12 bg-gradient-to-r from-teal-800 to-teal-950 rounded-[24px] p-8 text-center text-white relative overflow-hidden shadow-lg border border-teal-700/30">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.15),transparent)] pointer-events-none" />
          <h3 className="text-lg sm:text-xl font-extrabold mb-2">Pertanyaan Anda belum terjawab di atas?</h3>
          <p className="text-teal-200/90 text-xs sm:text-sm max-w-xl mx-auto mb-6">
            Setiap profil keuangan bersifat unik. Kirim pesan langsung ke saya, saya siap bantu menganalisis secara mendalam secara cuma-cuma.
          </p>
          <button
            onClick={handleContactClick}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all text-slate-900 font-bold px-6 py-3.5 rounded-[16px] text-sm shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            Tanya Langsung ke Mas Adi (Gratis)
          </button>
        </div>
      </div>
    </section>
  );
}
