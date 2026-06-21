"use client";

import { useMemo, useState } from "react";
import {
  calculateRewards,
  cardProfiles,
  formatINR,
} from "@/lib/calculators";

export function RewardsCalculator() {
  const [monthlySpend, setMonthlySpend] = useState(25000);
  const [cardId, setCardId] = useState("simplyclick");

  const profile = cardProfiles.find((c) => c.id === cardId) ?? cardProfiles[4];
  const result = useMemo(
    () => calculateRewards(monthlySpend, profile.earnRate, profile.cashValue),
    [monthlySpend, profile]
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-sbi-border bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold text-sbi-blue-dark">Rewards Estimator</h2>
        <p className="mt-1 text-sm text-sbi-muted">
          Estimate points earned and cash equivalent before redeeming on sbicard.com.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="card" className="text-sm font-medium text-slate-700">
              Card type
            </label>
            <select
              id="card"
              value={cardId}
              onChange={(e) => setCardId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-sbi-border px-4 py-3 text-sm outline-none focus:border-sbi-blue focus:ring-2 focus:ring-sbi-blue/20"
            >
              {cardProfiles.map((card) => (
                <option key={card.id} value={card.id}>
                  {card.name} ({card.earnRate}% earn rate)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="spend" className="text-sm font-medium text-slate-700">
              Monthly eligible spend: {formatINR(monthlySpend)}
            </label>
            <input
              id="spend"
              type="range"
              min={5000}
              max={200000}
              step={1000}
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(Number(e.target.value))}
              className="mt-2 w-full accent-sbi-blue"
            />
            <div className="mt-1 flex justify-between text-xs text-sbi-muted">
              <span>₹5,000</span>
              <span>₹2,00,000</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-sm text-sbi-muted">
            <p>
              Cash value per point: ₹{profile.cashValue.toFixed(2)} (approximate, varies by card).
            </p>
            <p className="mt-2">Points typically expire 24 months after accrual.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-sbi-blue-dark to-indigo-700 p-6 text-white sm:p-8">
          <p className="text-sm text-blue-100">Estimated annual cash value</p>
          <p className="mt-2 text-4xl font-bold">{formatINR(result.cashEquivalent)}</p>
          <p className="mt-4 text-sm text-blue-100">
            From {result.annualPoints.toLocaleString("en-IN")} points per year
          </p>
        </div>

        <div className="rounded-2xl border border-sbi-border bg-white p-6 shadow-sm">
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-sbi-muted">Monthly points</dt>
              <dd className="font-semibold">{result.monthlyPoints.toLocaleString("en-IN")}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sbi-muted">Annual points</dt>
              <dd className="font-semibold">{result.annualPoints.toLocaleString("en-IN")}</dd>
            </div>
            <div className="flex justify-between border-t border-sbi-border pt-4">
              <dt className="text-sbi-muted">Earn rate applied</dt>
              <dd className="font-semibold">{profile.earnRate}%</dd>
            </div>
          </dl>
        </div>

        <p className="text-xs leading-relaxed text-sbi-muted">
          Accelerated category bonuses and partner offers are not included. Redeem via sbicard.com
          or the official SBI Card app.
        </p>
      </div>
    </div>
  );
}
