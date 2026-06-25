import { useState, MouseEvent } from 'react';
import { ARTICLES, CONSULTANT_PROFILE } from '../data';
import { BookOpen, Calendar, Clock, ArrowRight, X, Heart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ArticleItem } from '../types';

export default function Articles() {
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});

  const handleLike = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const handleShare = (article: ArticleItem, e: MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.summary,
        url: window.location.href
      }).catch(console.error);
    } else {
      // Fallback
      navigator.clipboard.writeText(`${article.title} - ${window.location.href}`);
      alert('Tautan artikel berhasil disalin ke papan klip!');
    }
  };

  return (
    <section id="edukasi" className="py-24 bg-white relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-96 bg-amber-50/20 rounded-r-[100px] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-xs font-bold tracking-wider uppercase">
            <BookOpen className="w-3.5 h-3.5" />
            <span>KPR Intelligence Hub</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Artikel Edukasi & Strategi Menembus KPR
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Pengetahuan adalah kunci hemat miliaran rupiah. Pelajari taktik rahasia analis bank yang jarang diungkap ke publik.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article, index) => (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => setActiveArticle(article)}
              key={article.id}
              className="flex flex-col bg-slate-50 border border-slate-100/80 hover:border-teal-500/15 hover:bg-white rounded-[32px] overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 group"
            >
              {/* Cover Image Container */}
              <div className="relative aspect-video w-full bg-slate-200 overflow-hidden">
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-teal-800 font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                  {article.category}
                </span>
              </div>

              {/* Card Meta & Description */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-300" />
                      <span>{article.date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-300" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                {/* Bottom interactive action buttons */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <div className="flex items-center gap-3">
                    {/* Like Counter */}
                    <button 
                      onClick={(e) => handleLike(article.id, e)}
                      className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
                      title="Sukai Artikel"
                    >
                      <Heart className={`w-4 h-4 ${likes[article.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                      <span className="text-[10px] font-bold">{likes[article.id] || 12 + index * 4}</span>
                    </button>

                    {/* Share Button */}
                    <button 
                      onClick={(e) => handleShare(article, e)}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
                      title="Bagikan Tautan"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.article>
          ))}
        </div>

        {/* Dynamic Reader Modal Overlay */}
        <AnimatePresence>
          {activeArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setActiveArticle(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="bg-white rounded-[32px] overflow-hidden max-w-3xl w-full max-h-[85vh] shadow-2xl flex flex-col relative border border-slate-100"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:bg-white hover:text-slate-900 border border-slate-100 shadow-md transition-all active:scale-95"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Hero Cover inside Modal */}
                <div className="relative aspect-[21/9] w-full bg-slate-200">
                  <img 
                    src={activeArticle.imageUrl} 
                    alt={activeArticle.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  
                  {/* Category overlay */}
                  <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full bg-teal-700 text-white font-extrabold text-[10px] uppercase tracking-wider">
                    {activeArticle.category}
                  </span>
                </div>

                {/* Modal scrollable article body */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 no-scrollbar">
                  {/* Meta stats */}
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-bold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-slate-300" />
                      <span>{activeArticle.date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-slate-300" />
                      <span>{activeArticle.readTime}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {activeArticle.title}
                  </h3>

                  {/* Story paragraph lines mapping */}
                  <div className="space-y-4 text-slate-600 text-base leading-relaxed font-normal">
                    {activeArticle.content.map((paragraph, pIdx) => (
                      <p key={pIdx}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Call-to-action block inside article */}
                  <div className="p-6 rounded-2xl bg-teal-50 border border-teal-100 space-y-3 mt-8 text-slate-900">
                    <h4 className="text-sm font-extrabold">Punya Pertanyaan tentang Topik Ini?</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Saya bersedia mendiskusikan SLIK OJK, kelayakan dokumen kerja, atau kalkulasi Suku Bunga Fixed vs Floating Anda secara transparan gratis tanpa dipungut biaya.
                    </p>
                    <a
                      href={`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(`Halo Mas Adi, saya baru saja membaca artikel Anda tentang: "${activeArticle.title}". Saya mau tanya-tanya sedikit.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs transition-colors shadow-md shadow-teal-700/10"
                    >
                      <span>Tanya via WhatsApp</span>
                      <span>→</span>
                    </a>
                  </div>
                </div>

                {/* Footer of modal */}
                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Penulis: Adi Putra SN.</span>
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    Tutup Bacaan
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
