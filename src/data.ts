import { ServiceItem, TestimonialItem, ArticleItem } from './types';
// @ts-ignore
import profileAvatar from './assets/images/FOTO1.png';
// @ts-ignore
import housePrimary from './assets/images/house_primary_1782406155573.jpg';
// @ts-ignore
import houseSecondary from './assets/images/house_secondary_1782406172605.jpg';
// @ts-ignore
import houseTakeover from './assets/images/house_takeover_1782406193712.jpg';
// @ts-ignore
import houseTopup from './assets/images/house_topup_1782406217512.jpg';
// @ts-ignore
import houseSubsidi from './assets/images/house_subsidi_1782406234985.jpg';
// @ts-ignore
import houseCustom from './assets/images/house_custom_1782406253825.jpg';
// @ts-ignore
import blogSlikOjk from './assets/images/blog_slik_ojk_1782407602559.jpg';
// @ts-ignore
import blogKprDocuments from './assets/images/blog_kpr_documents_1782407627559.jpg';
// @ts-ignore
import blogFixedFloating from './assets/images/blog_fixed_floating_1782407656988.jpg';

export const CUSTOM_CASE_IMAGE = houseCustom;

export const CONSULTANT_PROFILE = {
  name: "ADI PUTRA SN",
  title: "Pendamping Rumah Pertama Anda",
  subTitle: "Pendamping Rumah Pertama Anda",
  experience: "10+ Tahun Pengalaman",
  bio: "Saya percaya setiap keluarga Indonesia berhak memiliki rumah impian tanpa harus bingung menghadapi proses KPR yang rumit. Karena itu, saya berkomitmen mendampingi setiap calon pembeli mulai dari konsultasi awal, simulasi cicilan, pengajuan bank, hingga proses akad selesai.",
  phone: "6285117110151", // Standard Indonesian country code format for API link
  email: "kprsales6@gmail.com",
  location: "Sudirman Central Business District (SCBD), Jakarta Selatan",
  operationalHours: "Senin - Sabtu, 08:00 - 18:00 WIB",
  avatar: profileAvatar, // High-end corporate headshot
  stats: [
    { value: "80+", label: "Klien Lolos Akad", description: "Membantu kepemilikan rumah pertama hingga selesai" },
    { value: "98.2%", label: "KPR Approval Rate", description: "Tingkat persetujuan tertinggi melalui analisis pra-checking" },
    { value: "Nobu+", label: "Mitra Utama KPR", description: "Fokus utama Bank Nobu & mitra perbankan nasional lainnya" },
    { value: "Rp 380M+", label: "Penyaluran Kredit", description: "Total nilai portofolio KPR yang berhasil di-approve" }
  ]
};

export const BANK_PARTNERS = [
  { name: "Bank Nobu", logoUrl: "" },
  { name: "Bank lainnya", logoUrl: "" }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "baru",
    title: "KPR Rumah Baru (Primary)",
    description: "Pendampingan pembelian rumah baru langsung dari developer terkemuka. Negosiasi suku bunga promo khusus dan pengurusan berkas super kilat.",
    iconName: "Home",
    tag: "Paling Populer",
    imageUrl: housePrimary
  },
  {
    id: "bekas",
    title: "KPR Rumah Bekas (Secondary)",
    description: "Solusi lengkap untuk pembelian rumah seken individu. Kami bantu penilaian (appraisal) independen, cek legalitas sertifikat, dan koordinasi dengan notaris pilihan.",
    iconName: "Key",
    tag: "Butuh Ketelitian",
    imageUrl: houseSecondary
  },
  {
    id: "takeover",
    title: "Take Over KPR (Refinancing)",
    description: "Pindahkan sisa cicilan KPR Anda yang sudah masuk bunga floating mahal ke bank lain dengan bunga promo tetap yang jauh lebih rendah. Hemat hingga ratusan juta rupiah!",
    iconName: "TrendingDown",
    tag: "Hemat Cicilan",
    imageUrl: houseTakeover
  },
  {
    id: "topup",
    title: "Top Up KPR & Multiguna",
    description: "Butuh dana tambahan untuk renovasi rumah, modal usaha, atau pendidikan anak? Maksimalkan nilai aset rumah Anda saat ini dengan bunga KPR yang terjangkau.",
    iconName: "ArrowUpRight",
    tag: "Aset Likuid",
    imageUrl: houseTopup
  },
  {
    id: "subsidi",
    title: "KPR Subsidi (Fasilitas FLPP)",
    description: "Bantuan kemudahan khusus bagi Masyarakat Berpenghasilan Rendah (MBR) dengan skema suku bunga tetap 5% flat hingga 20 tahun demi rumah pertama yang barokah.",
    iconName: "Award",
    tag: "Program Pemerintah",
    imageUrl: houseSubsidi
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Aditya Pratama",
    role: "Software Engineer di GoTo",
    houseLocation: "Gading Serpong, Tangerang",
    rating: 5,
    comment: "Sebagai pekerja IT dengan penghasilan gabungan yang tidak biasa bagi analis bank tradisional, saya hampir putus asa ditolak 2 bank. Pak Adi merapikan portfolio saya, menjelaskan bisnis model kami ke kepala analis, dan BOOM! Approve dalam 10 hari kerja dengan bunga promo flat 3 tahun. Sangat luar biasa!",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 1.8 Milyar",
    bankPartner: "BCA"
  },
  {
    id: "t2",
    name: "Indah & Yusuf",
    role: "Pasangan Muda / HR Specialist",
    houseLocation: "Cibubur, Depok",
    rating: 5,
    comment: "Sebagai pembeli rumah pertama, kami buta sama sekali soal proses appraisal dan notaris. Pak Adi mendampingi dari awal survey legalitas sertifikat rumah seken sampai hari penandatanganan akad. Terbuka, tidak ada biaya tersembunyi, dan selalu responsif di WhatsApp malam hari sekalipun.",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 850 Juta",
    bankPartner: "BTN Syariah"
  },
  {
    id: "t3",
    name: "Hendra Wijaya",
    role: "Pemilik Franchise Coffee Shop",
    houseLocation: "Menteng, Jakarta Pusat",
    rating: 5,
    comment: "Sebagai wiraswasta, bank sangat ketat memeriksa cashflow rekening koran kami. Pak Adi memberikan masukan penataan laporan keuangan 3 bulan sebelumnya. Alhasil, pengajuan take over KPR kami disetujui dengan bunga yang memangkas cicilan bulanan kami hingga Rp 4,5 juta!",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 4.2 Milyar",
    bankPartner: "Bank Mandiri"
  },
  {
    id: "t4",
    name: "Siti Rahmawati",
    role: "Dokter Spesialis Anak",
    houseLocation: "Pakuwon City, Surabaya",
    rating: 5,
    comment: "Jadwal praktek saya sangat padat. Berkat Pak Adi, saya tidak perlu repot bolak-balik ke bank. Cukup kirim dokumen via WhatsApp, semua disiapkan. Saya hanya perlu datang satu kali untuk tanda tangan akad KPR. Layanan bintang lima yang sangat efisien!",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 3.1 Milyar",
    bankPartner: "CIMB Niaga"
  },
  {
    id: "t5",
    name: "Ferry & Amalia",
    role: "Karyawan Swasta Multinasional",
    houseLocation: "Bintaro Jaya, Tangerang Selatan",
    rating: 5,
    comment: "Kami hampir kena penalti karena developer telat serah terima syarat KPR. Pak Adi turun langsung menengahi dan berkoordinasi dengan developer & bank secara cepat. Benar-benar penasihat yang tulus, sangat membela hak nasabah agar tidak dirugikan.",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 1.5 Milyar",
    bankPartner: "Permata Bank"
  },
  {
    id: "t6",
    name: "Reza Fahlevi",
    role: "Creative Director",
    houseLocation: "Sentul City, Bogor",
    rating: 5,
    comment: "Take over KPR lewat Pak Adi memangkas waktu cicilan saya dari 15 tahun sisa jadi cuma 10 tahun dengan cicilan bulanan yang tetap sama! Bunga mengambang bank lama saya mencekik sekali, beruntung diselamatkan lewat skema pemindahan ini. Terimakasih banyak!",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    loanAmount: "KPR Rp 2.4 Milyar",
    bankPartner: "OCBC NISP"
  }
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "art1",
    title: "Panduan Lengkap Lolos BI Checking (SLIK OJK) dengan Skor Sempurna",
    category: "Tips Lolos Kredit",
    readTime: "5 Menit Baca",
    date: "24 Juni 2026",
    summary: "Banyak pengajuan KPR langsung ditolak bank di hari pertama hanya karena riwayat kartu kredit lama senilai 50 ribu rupiah yang menunggak. Pelajari cara membersihkan riwayat BI Checking secara menyeluruh dan rahasia menaikkan skor kredit.",
    imageUrl: blogSlikOjk,
    content: [
      "BI Checking atau yang sekarang berganti nama menjadi SLIK OJK (Sistem Layanan Informasi Keuangan) merupakan gerbang utama persetujuan KPR.",
      "Skor kolektibilitas dinilai dari skala 1 sampai 5. Jika Anda berada di skala 3 ke atas, otomatis seluruh bank umum akan menolak pengajuan kredit Anda tanpa negosiasi.",
      "Langkah pertama membersihkan nama adalah mendatangi atau melacak secara online platform SLIK OJK Anda untuk mengidentifikasi kredit macet mana yang masih menggantung.",
      "Lakukan pelunasan segera pada lembaga pembiayaan bersangkutan. Penting: mintalah 'Surat Keterangan Lunas (SKL)' resmi karena sistem SLIK biasanya membutuhkan waktu hingga 30 hari untuk ter-update secara nasional.",
      "Konsultasikan riwayat SLIK Anda kepada kami sebelum mengajukan berkas ke bank, agar kami bisa memilihkan bank partner yang memiliki kebijakan moderat untuk kasus-kasus khusus."
    ]
  },
  {
    id: "art2",
    title: "Daftar Dokumen KPR yang Wajib Disiapkan agar disetujui dalam 7 Hari",
    category: "Panduan Dokumen",
    readTime: "4 Menit Baca",
    date: "18 Juni 2026",
    summary: "Keterlambatan proses KPR 90% disebabkan oleh berkas yang tidak lengkap atau tidak rapi. Ini daftar checklist terstruktur bagi karyawan maupun wiraswasta agar analis bank terkesan saat pertama kali membaca.",
    imageUrl: blogKprDocuments,
    content: [
      "Bagi Karyawan, dokumen standar seperti KTP, Kartu Keluarga, NPWP, Slip Gaji 3 bulan terakhir, dan Surat Keterangan Kerja (SKK) asli wajib disajikan rapi dalam resolusi tinggi.",
      "Bagi Wiraswasta, analis bank akan fokus pada Rekening Koran tabungan 6 bulan terakhir, laporan laba rugi sederhana, SIUP/NIB, serta foto fisik usaha yang representatif.",
      "Tips rahasia banker: Pastikan saldo rata-rata di rekening koran Anda minimal mencerminkan 3 kali lipat nilai estimasi cicilan bulanan yang Anda ajukan.",
      "Hindari mutasi kredit tidak jelas yang mencurigakan seperti transaksi judi online, pinjaman online berulang, atau penarikan tunai kartu kredit limit penuh yang merusak profil risiko.",
      "Kami menyediakan layanan audit dokumen gratis untuk mendeteksi kekurangan administrasi sebelum dikirim secara resmi ke bank."
    ]
  },
  {
    id: "art3",
    title: "Strategi Cerdas Memilih Suku Bunga KPR: Fixed vs Floating",
    category: "Edukasi Finansial",
    readTime: "6 Menit Baca",
    date: "10 Juni 2026",
    summary: "Jangan terjebak dengan promo bunga fixed 2% di tahun pertama jika ternyata bunga floating di tahun berikutnya melonjak hingga 14%. Berikut analisis matematis cara memilih skema bunga terbaik sesuai kestabilan karir Anda.",
    imageUrl: blogFixedFloating,
    content: [
      "Suku bunga fixed memberikan kepastian nominal cicilan selama periode tertentu (misalnya fixed 3 tahun atau 5 tahun). Setelah masa fixed selesai, bank akan menerapkan bunga floating.",
      "Bunga floating sangat dinamis bergantung pada suku bunga acuan BI (BI-Rate). Di Indonesia, bunga floating bisa beranjak naik hingga menyentuh 12% - 14%.",
      "Bagi Anda yang menyukai stabilitas pengeluaran bulanan, pilihlah skema 'Fixed Panjang' (seperti fixed 8 sampai 10 tahun) yang ditawarkan beberapa bank BUMN.",
      "Jika Anda berencana melakukan pelunasan dipercepat (misalnya karena ekspektasi bonus tahunan atau warisan), pilihlah masa fixed pendek dengan denda penalti pelunasan yang minim.",
      "Hubungi saya untuk simulasi perbandingan cicilan riil antar bank BUMN dan swasta guna menemukan penawaran dengan 'Total Cost of Credit' paling hemat."
    ]
  }
];
