import { useState, useMemo, FormEvent } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, MessageSquare, AlertTriangle, BadgeCheck, HelpCircle, User, Phone, Coins, Briefcase } from 'lucide-react';
import { EligibilityInput, EligibilityResult, EligibilityStatus } from '../types';
import { CONSULTANT_PROFILE } from '../data';
import { trackCTA } from '../lib/tracking';

export default function EligibilityChecker() {
  // Local form inputs
  const [name, setName] = useState<string>('');
  const [whatsapp, setWhatsapp] = useState<string>('');
  const [income, setIncome] = useState<number>(15000000); // 15 Juta default
  const [existingDebt, setExistingDebt] = useState<number>(2000000); // 2 Juta default
  const [employmentStatus, setEmploymentStatus] = useState<EligibilityInput['employmentStatus']>('Karyawan Tetap');
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  // Currency Formatter Helper
  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Real-time calculation of bank metrics (DSR)
  const calculationResult = useMemo<EligibilityResult>(() => {
    if (income <= 0) {
      return {
        status: 'Perlu Konsultasi',
        maxInstallment: 0,
        estimatedDebtRatio: 0,
        description: 'Mohon masukkan nilai pendapatan bulanan yang valid untuk menganalisa rasio kredit Anda.',
        colorClass: 'text-rose-600',
        bgClass: 'bg-rose-50 border-rose-100'
      };
    }

    // Bank rules: Maximum debt burden is usually 35% of gross/net income
    const maxInstallmentCap = income * 0.35;
    const remainingInstallmentQuota = Math.max(0, maxInstallmentCap - existingDebt);
    const estimatedDsrPercent = ((existingDebt) / income) * 100;

    let status: EligibilityStatus = 'Cukup Layak';
    let description = '';
    let colorClass = 'text-amber-600';
    let bgClass = 'bg-amber-50 border-amber-100';

    if (estimatedDsrPercent > 35) {
      status = 'Perlu Konsultasi';
      description = 'Rasio cicilan berjalan Anda saat ini sudah melebihi 35% kapasitas pendapatan Anda. Bank akan sangat berhati-hati meloloskan pinjaman tambahan. Anda membutuhkan strategi penyusunan portofolio atau opsi pelunasan dipercepat (top up) yang bisa saya bantu.';
      colorClass = 'text-rose-600';
      bgClass = 'bg-rose-50 border-rose-100';
    } else if (employmentStatus === 'Karyawan Kontrak' && remainingInstallmentQuota < 3000000) {
      status = 'Perlu Konsultasi';
      description = 'Status pekerjaan kontrak memiliki bobot risiko tinggi bagi analis bank, dikombinasikan dengan sisa kuota cicilan yang terbatas. Kami sarankan untuk konsultasi guna mencari opsi bank partner yang ramah terhadap status kontrak.';
      colorClass = 'text-rose-600';
      bgClass = 'bg-rose-50 border-rose-100';
    } else if (remainingInstallmentQuota >= 4500000 && (employmentStatus === 'Karyawan Tetap' || employmentStatus === 'Profesional')) {
      status = 'Sangat Layak';
      description = 'Luar biasa! Profil keuangan Anda dinilai sangat kokoh oleh standar penilaian bank. Kuota cicilan mencukupi dan status pekerjaan Anda berada di kategori risiko rendah. Anda berpeluang besar mendapatkan persetujuan kilat dan penawaran suku bunga terendah.';
      colorClass = 'text-emerald-600';
      bgClass = 'bg-emerald-50 border-emerald-100';
    } else {
      status = 'Cukup Layak';
      description = 'Profil Anda memenuhi kriteria aman standar perbankan. Anda bisa mengajukan rumah pertama dengan kisaran cicilan hingga ' + formatIDR(remainingInstallmentQuota) + ' per bulan. Sebaiknya hindari mengambil pinjaman baru atau Paylater selama masa pengajuan KPR.';
      colorClass = 'text-amber-600';
      bgClass = 'bg-amber-50 border-amber-100';
    }

    return {
      status,
      maxInstallment: Math.round(remainingInstallmentQuota),
      estimatedDebtRatio: parseFloat(estimatedDsrPercent.toFixed(1)),
      description,
      colorClass,
      bgClass
    };
  }, [income, existingDebt, employmentStatus]);

  const handleWASubmit = (e: FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);

    trackCTA({
      ctaId: 'eligibility-checker-submit',
      label: `Eligibility Form Submit: ${calculationResult.status}`,
      location: 'Eligibility Checker Section',
      value: calculationResult.status === 'Sangat Layak' ? 3.0 : 2.0
    });

    const text = `Halo Mas Adi, saya ingin mengajukan konsultasi KPR setelah melakukan Cek Kelayakan di website. Ini data saya:
- Nama: ${name || 'Nasabah Baru'}
- Penghasilan/Bulan: ${formatIDR(income)}
- Cicilan Berjalan saat ini: ${formatIDR(existingDebt)}
- Status Pekerjaan: ${employmentStatus}
- Hasil Analisa Web: ${calculationResult.status} (Sisa Kuota: ${formatIDR(calculationResult.maxInstallment)})

Tolong dibantu carikan strategi KPR terbaik agar berkas saya cepat disetujui bank ya. Terimakasih!`;

    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="kelayakan" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-50/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Pra-Checking Analisis Kredit</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cek Kemampuan Kredit & Kelayakan KPR Anda
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Sistem kami mensimulasikan matriks analisis Debt Service Ratio (DSR) bank secara real-time. Ketahui peluang Anda disetujui bank sebelum mengajukan dokumen resmi.
          </p>
        </div>

        {/* Form & Realtime Result Split Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Form (Col 7) */}
          <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-[32px] border border-slate-100 flex flex-col justify-between">
            <form onSubmit={handleWASubmit} className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900 pb-2 border-b border-slate-200">Form Evaluasi Profil Keuangan</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Nama Lengkap */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>Nama Lengkap</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium text-slate-800 outline-hidden transition-all text-sm"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>

                {/* Nomor WhatsApp */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>Nomor WhatsApp</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-medium text-slate-800 outline-hidden transition-all text-sm"
                    placeholder="Contoh: 0812XXXXXXXX"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Pendapatan Bulanan */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-slate-400" />
                    <span>Penghasilan Bersih Per Bulan</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-400 text-xs font-bold">Rp</span>
                    </div>
                    <input
                      type="number"
                      required
                      min={100000}
                      value={income}
                      onChange={(e) => setIncome(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-slate-800 outline-hidden transition-all text-sm"
                    />
                  </div>
                  <div className="text-[10px] text-teal-800 font-semibold">{formatIDR(income)}</div>
                </div>

                {/* Cicilan Berjalan */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5 text-slate-400" />
                    <span>Total Cicilan Berjalan Lain</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-400 text-xs font-bold">Rp</span>
                    </div>
                    <input
                      type="number"
                      required
                      min={0}
                      value={existingDebt}
                      onChange={(e) => setExistingDebt(Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-slate-800 outline-hidden transition-all text-sm"
                    />
                  </div>
                  <div className="text-[10px] text-slate-500 font-medium">Motor, Mobil, Kartu Kredit, Paylater: <strong className="text-teal-800">{formatIDR(existingDebt)}</strong></div>
                </div>
              </div>

              {/* Status Pekerjaan */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  <span>Status Pekerjaan</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Karyawan Tetap', 'Karyawan Kontrak', 'Pengusaha / Wiraswasta', 'Profesional'] as const).map((status) => (
                    <button
                      type="button"
                      key={status}
                      onClick={() => setEmploymentStatus(status)}
                      className={`px-3 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                        employmentStatus === status
                          ? 'bg-teal-700 border-teal-700 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 group"
                  id="eligibility-submit-btn"
                >
                  <MessageSquare className="w-4 h-4 fill-white/10 group-hover:scale-110 transition-transform" />
                  <span>Kirim Data & Konsultasi Hasil via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Live Results Display (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-[32px] border border-slate-200 bg-white shadow-sm relative">
            <div className="space-y-6">
              
              <div className="pb-4 border-b border-slate-100">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Live Analysis</span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">Status Kelayakan Kredit</h3>
              </div>

              {/* Status Indicator Container */}
              <div className={`p-6 rounded-2xl border ${calculationResult.bgClass} flex flex-col items-center text-center space-y-3`}>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Hasil Analisis Instan</span>
                <div className="flex items-center gap-2.5">
                  {calculationResult.status === 'Sangat Layak' && <BadgeCheck className="w-8 h-8 text-emerald-600 fill-emerald-100" />}
                  {calculationResult.status === 'Cukup Layak' && <BadgeCheck className="w-8 h-8 text-amber-600 fill-amber-100" />}
                  {calculationResult.status === 'Perlu Konsultasi' && <AlertTriangle className="w-8 h-8 text-rose-600" />}
                  
                  <span className={`text-2xl sm:text-3xl font-extrabold ${calculationResult.colorClass}`}>
                    {calculationResult.status}
                  </span>
                </div>
                <div className="h-px bg-slate-200/50 w-full my-1" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  {calculationResult.description}
                </p>
              </div>

              {/* Dynamic Financial Numbers */}
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
                  <span className="text-xs text-slate-500 font-semibold">Batas Kuota Cicilan KPR Maksimal:</span>
                  <span className="text-sm font-extrabold text-teal-800">{formatIDR(calculationResult.maxInstallment)}</span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
                  <span className="text-xs text-slate-500 font-semibold">Rasio Beban Utang Saat Ini (DSR):</span>
                  <span className={`text-sm font-extrabold ${calculationResult.estimatedDebtRatio > 35 ? 'text-rose-600' : 'text-slate-800'}`}>
                    {calculationResult.estimatedDebtRatio}%
                  </span>
                </div>
              </div>

              {/* DSR Visual Safe Gauge */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>RISIKO RENDAH (DSR &lt; 30%)</span>
                  <span>RISIKO TINGGI (&gt; 35%)</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
                  {/* Gauge indicator */}
                  <div 
                    className={`h-full transition-all duration-500 ${calculationResult.estimatedDebtRatio > 35 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    style={{ width: `${Math.min(100, calculationResult.estimatedDebtRatio * 2.5)}%` }}
                  />
                  {/* 35% marker line */}
                  <div className="absolute top-0 bottom-0 left-[87.5%] w-0.5 bg-rose-600" title="Batas Aman" />
                </div>
              </div>

            </div>

            {/* Quick Consultation call-to-action */}
            <div className="mt-8 pt-6 border-t border-slate-100 text-center space-y-3">
              <p className="text-xs text-slate-500 leading-relaxed">
                Hasil pengecekan ini bersifat perkiraan/pra-analisis. Untuk persetujuan resmi 100%, bank akan memeriksa skor SLIK OJK Anda secara mendalam.
              </p>
              <div className="inline-flex items-center gap-1 text-xs text-teal-700 font-bold">
                <span>Ingin bantuan cek SLIK OJK gratis?</span>
                <a href={`https://wa.me/${CONSULTANT_PROFILE.phone}?text=Halo%20Mas%20Adi%2C%20bisa%20bantu%20cara%20tarik%20dan%20cek%20SLIK%20OJK%20saya%20gratis%3F`} target="_blank" rel="noreferrer" className="underline hover:text-teal-800">Tanyakan Caranya</a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
