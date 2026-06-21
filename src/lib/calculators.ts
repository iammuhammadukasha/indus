export type EMITenure = 3 | 6 | 9 | 12 | 18 | 24 | 36;

export type BureauTier = "low" | "mid" | "high";

export const tenureOptions: EMITenure[] = [3, 6, 9, 12, 18, 24, 36];

export const bureauRates: Record<BureauTier, { min: number; max: number; label: string }> = {
  low: { min: 22, max: 25, label: "Score ≤ 700" },
  mid: { min: 17, max: 20, label: "Score 701–780" },
  high: { min: 9.5, max: 16, label: "Score > 780" },
};

export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number
): { emi: number; totalInterest: number; totalPayment: number; processingFee: number } {
  const monthlyRate = annualRate / 12 / 100;
  const emi =
    monthlyRate === 0
      ? principal / tenureMonths
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
        (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalPayment = emi * tenureMonths;
  const processingFee = Math.min(Math.max(principal * 0.02, 249), 1500);

  return {
    emi: Math.round(emi),
    totalInterest: Math.round(totalPayment - principal),
    totalPayment: Math.round(totalPayment),
    processingFee: Math.round(processingFee),
  };
}

export type CardRewardProfile = {
  id: string;
  name: string;
  earnRate: number;
  cashValue: number;
};

export const cardProfiles: CardRewardProfile[] = [
  { id: "simplyclick", name: "SimplyCLICK", earnRate: 5, cashValue: 0.25 },
  { id: "cashback", name: "Cashback", earnRate: 5, cashValue: 0.25 },
  { id: "elite", name: "Elite", earnRate: 2, cashValue: 0.25 },
  { id: "prime", name: "Prime", earnRate: 2, cashValue: 0.25 },
  { id: "default", name: "General Rewards", earnRate: 1, cashValue: 0.25 },
];

export function calculateRewards(
  monthlySpend: number,
  earnRate: number,
  cashValuePerPoint: number
): { monthlyPoints: number; annualPoints: number; cashEquivalent: number } {
  const monthlyPoints = Math.round(monthlySpend * (earnRate / 100));
  const annualPoints = monthlyPoints * 12;
  const cashEquivalent = Math.round(annualPoints * cashValuePerPoint);

  return { monthlyPoints, annualPoints, cashEquivalent };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
