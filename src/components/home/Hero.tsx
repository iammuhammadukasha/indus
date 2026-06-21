"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Calculator, ShieldCheck } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";

export function Hero() {
  const hydrated = useHydrated();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sbi-blue-dark via-sbi-blue to-blue-700 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_40%)]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
        <motion.div
          initial={hydrated ? { opacity: 0, y: 20 } : false}
          animate={hydrated ? { opacity: 1, y: 0 } : false}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-blue-200">SBI Credit Card Services Guide</p>
          <h1 className="mt-3 max-w-xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Everything your card can do, explained clearly
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-blue-100">
            Calculators, step-by-step guides, and security tips for activation, rewards,
            EMIs, and account management.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-sbi-blue-dark transition hover:bg-blue-50"
            >
              Browse services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/emi-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Calculator className="h-4 w-4" />
              EMI calculator
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={hydrated ? { opacity: 0, scale: 0.96 } : false}
          animate={hydrated ? { opacity: 1, scale: 1 } : false}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-emerald-300" />
            <div>
              <p className="font-semibold">Safe by design</p>
              <p className="text-sm text-blue-100">No card numbers, CVV, or OTP collected here</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {[
              { label: "Service guides", value: "8+" },
              { label: "Calculators", value: "2" },
              { label: "FAQ answers", value: "10+" },
              { label: "Official links", value: "100%" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 p-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-blue-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
