import { RewardsCalculator } from "@/components/tools/RewardsCalculator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rewards Calculator | Indus Card Help",
  description: "Estimate SBI Credit Card reward points and cash redemption value by card type and monthly spend.",
};

export default function RewardsCalculatorPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-sbi-blue-dark">Rewards Calculator</h1>
        <p className="mt-3 text-sbi-muted">
          Estimate how many points you could earn and their approximate cash value before redeeming
          on the official SBI Card portal.
        </p>
      </div>
      <div className="mt-10">
        <RewardsCalculator />
      </div>
    </div>
  );
}
