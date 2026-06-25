import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, HelpCircle, MessageSquare, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { KPRCalculatorInput, KPRCalculatorResult } from '../types';
import { CONSULTANT_PROFILE } from '../data';

export default function KPRCalculator() {
  // Initial state variables
  const [homePrice, setHomePrice] = useState<number>(1000000000); // 1 Milyar Rupiah
  const [downPayment, setDownPayment] = useState<number>(200000000); // 200 Juta Rupiah (20%)
  const [tenorYears, setTenorYears] = useState<number>(15);
  const [interestRate, setInterestRate] = useState<number>(5.5); // 5.5% promo standard
  const [dpType, setDpType] = useState<'amount' | 'percent'>('percent');
  const [dpPercentInput, setDpPercentInput] = useState<number>(20);

  // Synchronize DP and Percentages
  useEffect(() => {
    if (dpType === 'percent') {
      const calculatedDp = Math.round((dpPercentInput / 100) * homePrice);
      setDownPayment(calculatedDp);
    } else {
      const calculatedPercent = parseFloat(((downPayment / homePrice) * 100).toFixed(1));
      setDpPercentInput(calculatedPercent);
    }
  }, [homePrice, dpPercentInput, dpType]);

  // Handle direct manual amount edits
  const handleDpAmountChange = (val: number) => {
    setDpType('amount');
    const safeVal = Math.min(val, homePrice * 0.99); // max 99%
    setDownPayment(safeVal);
  };

  const handleDpPercentChange = (val: number) => {
    setDpType('percent');
    const safeVal = Math.min(Math.max(val, 0), 99);
    setDpPercentInput(safeVal);
  };

  // Perform Mortgage Calculations (Memoized for zero-lag realtime reactivity)
  const results = useMemo<KPRCalculatorResult>(() => {
    const totalLoan = Math.max(0, homePrice - downPayment);
    const dpPercentage = homePrice > 0 ? parseFloat(((downPayment / homePrice) * 100).toFixed(1)) : 0;
    
    const monthlyRate = (interestRate / 100) / 12;
    const totalMonths = tenorYears * 12;

    let monthlyInstallment = 0;
    if (totalLoan > 0) {
      if (monthlyRate === 0) {
        monthlyInstallment = totalLoan / totalMonths;
      } else {
        monthlyInstallment = (totalLoan * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                             (Math.pow(1 + monthlyRate, totalMonths) - 1);
      }
    }

    const totalPayment = (monthlyInstallment * totalMonths);
    const totalInterest = Math.max(0, totalPayment - totalLoan);

    return {
      monthlyInstallment: Math.round(monthlyInstallment),
      totalLoan,
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      dpPercentage
    };
  }, [homePrice, downPayment, tenorYears, interestRate]);

  // Currency Formatter Helper
  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleWACalculator = () => {
    const text = `Halo Mas Adi, saya sudah mencoba kalkulator simulasi KPR di website Anda. Ini rincian rencana saya:
- Harga Rumah: ${formatIDR(homePrice)}
- DP rencana: ${formatIDR(downPayment)} (${results.dpPercentage}%)
- Tenor: ${tenorYears} Tahun
- Suku Bunga: ${interestRate}%
- Estimasi cicilan bulanan: ${formatIDR(results.monthlyInstallment)}

Bisa tolong bantu carikan bank partner dengan bunga terbaik untuk profil saya?`;
    window.open(`https://wa.me/${CONSULTANT_PROFILE.phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Helper Quick Presets
  const setQuickPreset = (price: number, dpPct: number, rate: number, tenor: number) => {
    setHomePrice(price);
    setDpPercentInput(dpPct);
    setDpType('percent');
    setInterestRate(rate);
    setTenorYears(tenor);
  };

  return (
    <section id="kalkulator" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-teal-800 text-xs font-bold tracking-wider uppercase">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator KPR Interaktif</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hitung Rencana Angsuran KPR Anda secara Presisi
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Gunakan simulator real-time ini untuk meraba besaran pengeluaran bulanan. Tanpa reload, transparan, dilengkapi simulasi bunga promo.
          </p>
        </div>

        {/* Quick Presets row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">Pilih Rekomendasi Hunian:</span>
          <button 
            onClick={() => setQuickPreset(600000000, 10, 2.99, 15)}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-700 transition-all shadow-2xs"
          >
            🏡 Rumah Subsidi / Terjangkau (Rp 600jt)
          </button>
          <button 
            onClick={() => setQuickPreset(1200000000, 15, 5.5, 20)}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-700 transition-all shadow-2xs"
          >
            🏢 Milenial Cluster (Rp 1.2M)
          </button>
          <button 
            onClick={() => setQuickPreset(2500000000, 20, 6.25, 20)}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-500 hover:text-teal-700 transition-all shadow-2xs"
          >
            🏰 Premium Modern Residence (Rp 2.5M)
          </button>
        </div>

        {/* Main Grid: Inputs vs Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Section (Col span 7) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-[32px] border border-slate-100 shadow-sm flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* INPUT 1: Harga Rumah */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-800">Harga Properti Rumah (Rp)</label>
                  <span className="text-xs text-slate-400 font-mono">IDR</span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-400 font-bold text-sm">Rp</span>
                  </div>
                  <input
                    type="number"
                    value={homePrice}
                    onChange={(e) => setHomePrice(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-lg text-slate-900 outline-hidden transition-all"
                    placeholder="Contoh: 1000000000"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>Minimal Rp 100 Juta</span>
                  <span className="font-bold text-teal-800">{formatIDR(homePrice)}</span>
                </div>
                {/* Property Range Slider */}
                <input
                  type="range"
                  min={100000000}
                  max={5000000000}
                  step={50000000}
                  value={homePrice}
                  onChange={(e) => setHomePrice(parseInt(e.target.value))}
                  className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-700"
                />
              </div>

              {/* INPUT 2: Down Payment (DP) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-800">Uang Muka / Down Payment (DP)</label>
                  <div className="flex bg-slate-100 rounded-lg p-0.5 border border-slate-200">
                    <button
                      onClick={() => setDpType('percent')}
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors ${dpType === 'percent' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Persen (%)
                    </button>
                    <button
                      onClick={() => setDpType('amount')}
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-md transition-colors ${dpType === 'amount' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Nominal (Rp)
                    </button>
                  </div>
                </div>

                <div className="relative">
                  {dpType === 'percent' ? (
                    <>
                      <input
                        type="number"
                        min={0}
                        max={95}
                        value={dpPercentInput}
                        onChange={(e) => handleDpPercentChange(parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-lg text-slate-900 outline-hidden transition-all"
                        placeholder="Contoh: 15"
                      />
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <span className="text-slate-400 font-bold">%</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-slate-400 font-bold text-sm">Rp</span>
                      </div>
                      <input
                        type="number"
                        value={downPayment}
                        onChange={(e) => handleDpAmountChange(parseInt(e.target.value) || 0)}
                        className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-lg text-slate-900 outline-hidden transition-all"
                      />
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span>Persentase DP Aktual: <strong>{results.dpPercentage}%</strong></span>
                  <span className="font-bold text-teal-800">{formatIDR(downPayment)}</span>
                </div>
              </div>

              {/* INPUT 3 & 4: Grid Suku Bunga dan Tenor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Tenor / Masa Pinjaman */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <span>Tenor Kredit (Tahun)</span>
                  </label>
                  <select
                    value={tenorYears}
                    onChange={(e) => setTenorYears(parseInt(e.target.value))}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-bold text-slate-900 bg-white outline-hidden transition-all"
                  >
                    <option value={5}>5 Tahun (60 Bulan)</option>
                    <option value={10}>10 Tahun (120 Bulan)</option>
                    <option value={15}>15 Tahun (180 Bulan)</option>
                    <option value={20}>20 Tahun (240 Bulan)</option>
                    <option value={25}>25 Tahun (300 Bulan)</option>
                  </select>
                  <p className="text-[10px] text-slate-400">Pilihan populer bagi keluarga muda: 15-20 Tahun</p>
                </div>

                {/* Suku Bunga Tahunan */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-slate-800">Suku Bunga (% P.A)</label>
                    <span className="text-[10px] font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md uppercase tracking-wider">Bunga Flat/Promo</span>
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      step={0.01}
                      min={0.1}
                      max={30}
                      value={interestRate}
                      onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-teal-600 focus:ring-1 focus:ring-teal-600 font-extrabold text-lg text-slate-900 outline-hidden transition-all"
                      placeholder="5.5"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <span className="text-slate-400 font-bold">%</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Rata-rata suku bunga promo bank saat ini: 2.99% - 6.5%</p>
                </div>
              </div>

            </div>

            {/* Bottom Alert regarding Floating Rate */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex items-start gap-3 mt-6">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong>Catatan Penting:</strong> Simulasi ini mengasumsikan suku bunga tetap (fixed) sepanjang tenor. Di lapangan, setelah masa fixed (biasanya 3-5 tahun), bank akan menerapkan suku bunga mengambang (floating). Konsultasikan skema transisi bunga ini dengan saya secara langsung agar aman.
              </div>
            </div>

          </div>

          {/* Outputs / Calculations Display Column (Col span 5) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 text-white p-8 sm:p-10 rounded-[32px] shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Visual Backdrops inside dark panel */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              
              <div className="pb-4 border-b border-slate-800">
                <span className="text-[10px] font-bold tracking-widest text-teal-400 uppercase">Estimasi Hasil Simulasi</span>
                <h3 className="text-lg font-bold text-white mt-1">Rincian Angsuran Finansial</h3>
              </div>

              {/* Installment Main Highlight */}
              <div className="space-y-2">
                <p className="text-xs text-slate-400 font-medium">Estimasi Cicilan Bulanan Anda</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 tracking-tight" id="calc-monthly-installment">
                  {formatIDR(results.monthlyInstallment)}
                  <span className="text-xs text-slate-400 font-medium tracking-normal ml-1">/ Bulan</span>
                </p>
                <p className="text-[10px] text-slate-400">Angsuran selama {tenorYears * 12} bulan flat jika bunga tetap.</p>
              </div>

              {/* Core Breakdown numbers */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                
                {/* Row 1: Total Pinjaman Pokok */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Total Kredit Pokok (Bank)</span>
                  <span className="text-sm font-bold text-white">{formatIDR(results.totalLoan)}</span>
                </div>

                {/* Row 2: Uang Muka DP */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Uang Muka (DP) Anda</span>
                  <span className="text-sm font-bold text-slate-300">
                    {formatIDR(downPayment)} <span className="text-[10px] text-teal-400 ml-1">({results.dpPercentage}%)</span>
                  </span>
                </div>

                {/* Row 3: Total Pembayaran Bunga */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Estimasi Total Bunga Kredit</span>
                  <span className="text-sm font-bold text-amber-400">{formatIDR(results.totalInterest)}</span>
                </div>

                {/* Separator */}
                <div className="h-px bg-slate-800 w-full my-2" />

                {/* Row 4: Total Pengembalian */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-semibold">Total Pengembalian + Pokok</span>
                  <span className="text-base font-extrabold text-white">{formatIDR(results.totalPayment)}</span>
                </div>

              </div>

              {/* Visual SVG Progress Bar comparing loan vs interest */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>POKOK ({Math.round((results.totalLoan / (results.totalPayment || 1)) * 100)}%)</span>
                  <span>BUNGA ({Math.round((results.totalInterest / (results.totalPayment || 1)) * 100)}%)</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-emerald-400 transition-all duration-500" 
                    style={{ width: `${(results.totalLoan / (results.totalPayment || 1)) * 100}%` }}
                  />
                  <div 
                    className="h-full bg-amber-500 transition-all duration-500" 
                    style={{ width: `${(results.totalInterest / (results.totalPayment || 1)) * 100}%` }}
                  />
                </div>
              </div>

            </div>

            {/* Bottom Panel Actions */}
            <div className="relative z-10 pt-8 mt-8 border-t border-slate-800 space-y-4">
              <div className="text-xs text-slate-400 text-center italic">
                Suka dengan simulasi cicilan ini? Amankan kuota promo bunga ke bank sebelum berakhir.
              </div>
              <button
                onClick={handleWACalculator}
                className="w-full py-4 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2.5 group"
                id="calc-cta-btn"
              >
                <MessageSquare className="w-5 h-5 fill-white/10 group-hover:scale-110 transition-transform" />
                <span>Kirim Hasil Simulasi ke Pak Adi</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
