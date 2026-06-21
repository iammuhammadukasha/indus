import { EMICalculator } from "@/components/tools/EMICalculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flexipay EMI Calculator | Indus Card Help",
  description: "Calculate estimated EMI for SBI Card Flexipay conversions with official interest rate tiers.",
};

export default function EMICalculatorPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-sbi-blue-dark">Flexipay EMI Calculator</h1>
        <p className="mt-3 text-sbi-muted">
          Estimate monthly installments before booking Flexipay on sbicard.com. Based on published
          bureau score tiers and processing fee rules.
        </p>
      </div>
      <div className="mt-10">
        <EMICalculator />
      </div>
    </div>
  );
}
