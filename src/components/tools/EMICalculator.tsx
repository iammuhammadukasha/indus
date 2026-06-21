"use client";

import { useMemo, useState } from "react";
import {
  bureauRates,
  calculateEMI,
  formatINR,
  tenureOptions,
  type BureauTier,
  type EMITenure,
} from "@/lib/calculators";

export function EMICalculator() {
  const [amount, setAmount] = useState(50000);
  const [tenure, setTenure] = useState<EMITenure>(12);
  const [bureau, setBureau] = useState<BureauTier>("mid");
  const [rate, setRate] = useState(18);

  const result = useMemo(
    () => calculateEMI(amount, rate, tenure),
    [amount, rate, tenure]
  );

  const tier = bureauRates[bureau];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-sbi-border bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold text-sbi-blue-dark">Flexipay EMI Calculator</h2>
        <p className="mt-1 text-sm text-sbi-muted">
          Estimate monthly installments for eligible transactions above ₹2,500.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <label htmlFor="amount" className="text-sm font-medium text-slate-700">
              Transaction amount: {formatINR(amount)}
            </label>
            <input
              id="amount"
              type="range"
              min={2500}
              max={500000}
              step={500}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-2 w-full accent-sbi-blue"
            />
            <div className="mt-1 flex justify-between text-xs text-sbi-muted">
              <span>₹2,500</span>
              <span>₹5,00,000</span>
            </div>
          </div>

          <div>
            <label htmlFor="tenure" className="text-sm font-medium text-slate-700">
              Tenure (months)
            </label>
            <select
              id="tenure"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value) as EMITenure)}
              className="mt-2 w-full rounded-xl border border-sbi-border px-4 py-3 text-sm outline-none focus:border-sbi-blue focus:ring-2 focus:ring-sbi-blue/20"
            >
              {tenureOptions.map((t) => (
                <option key={t} value={t} disabled={t === 36 && amount < 30000}>
                  {t} months{t === 36 ? " (min ₹30,000)" : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bureau" className="text-sm font-medium text-slate-700">
              Credit bureau tier
            </label>
            <select
              id="bureau"
              value={bureau}
              onChange={(e) => {
                const tierKey = e.target.value as BureauTier;
                setBureau(tierKey);
                const midRate = (bureauRates[tierKey].min + bureauRates[tierKey].max) / 2;
                setRate(midRate);
              }}
              className="mt-2 w-full rounded-xl border border-sbi-border px-4 py-3 text-sm outline-none focus:border-sbi-blue focus:ring-2 focus:ring-sbi-blue/20"
            >
              {(Object.keys(bureauRates) as BureauTier[]).map((key) => (
                <option key={key} value={key}>
                  {bureauRates[key].label} ({bureauRates[key].min}%–{bureauRates[key].max}% p.a.)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="rate" className="text-sm font-medium text-slate-700">
              Interest rate: {rate.toFixed(1)}% p.a.
            </label>
            <input
              id="rate"
              type="range"
              min={tier.min}
              max={tier.max}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-sbi-blue"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl bg-gradient-to-br from-sbi-blue-dark to-sbi-blue p-6 text-white sm:p-8">
          <p className="text-sm text-blue-100">Estimated monthly EMI</p>
          <p className="mt-2 text-4xl font-bold">{formatINR(result.emi)}</p>
          <p className="mt-4 text-sm text-blue-100">For {tenure} months at {rate.toFixed(1)}% p.a.</p>
        </div>

        <div className="rounded-2xl border border-sbi-border bg-white p-6 shadow-sm">
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-sbi-muted">Principal</dt>
              <dd className="font-semibold">{formatINR(amount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sbi-muted">Total interest</dt>
              <dd className="font-semibold">{formatINR(result.totalInterest)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sbi-muted">Total payment</dt>
              <dd className="font-semibold">{formatINR(result.totalPayment)}</dd>
            </div>
            <div className="flex justify-between border-t border-sbi-border pt-4">
              <dt className="text-sbi-muted">Processing fee (est.)</dt>
              <dd className="font-semibold">{formatINR(result.processingFee)}</dd>
            </div>
          </dl>
        </div>

        <p className="text-xs leading-relaxed text-sbi-muted">
          Rates based on published Flexipay tiers from sbicard.com. Actual rates may vary.
          Book Flexipay via sbicard.com, SMS &quot;FP&quot; to 56767, or call 1860 180 1290.
        </p>
      </div>
    </div>
  );
}
