export interface KPRCalculatorInput {
  homePrice: number;
  downPayment: number;
  tenorYears: number;
  interestRate: number;
}

export interface KPRCalculatorResult {
  monthlyInstallment: number;
  totalLoan: number;
  totalInterest: number;
  totalPayment: number;
  dpPercentage: number;
}

export interface EligibilityInput {
  name: string;
  whatsapp: string;
  monthlyIncome: number;
  existingDebts: number;
  employmentStatus: 'Karyawan Tetap' | 'Karyawan Kontrak' | 'Pengusaha / Wiraswasta' | 'Profesional';
}

export type EligibilityStatus = 'Sangat Layak' | 'Cukup Layak' | 'Perlu Konsultasi';

export interface EligibilityResult {
  status: EligibilityStatus;
  maxInstallment: number;
  estimatedDebtRatio: number;
  description: string;
  colorClass: string;
  bgClass: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
  imageUrl?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  houseLocation: string;
  rating: number;
  comment: string;
  avatarUrl: string;
  loanAmount: string;
  bankPartner: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  summary: string;
  imageUrl: string;
  content: string[];
}
