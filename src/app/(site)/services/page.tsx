import Link from "next/link";
import { serviceTiles } from "@/lib/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Services | Indus Card Help",
  description: "Browse all SBI Credit Card service guides including activation, rewards, limits, and security.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-sbi-blue-dark">All card services</h1>
        <p className="mt-3 text-sbi-muted">
          Every service area from the reference portal, rebuilt as accurate step-by-step guides
          with links to official SBI Card channels.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {serviceTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <Link
              key={tile.id}
              href={tile.href}
              className="group rounded-2xl border border-sbi-border bg-white p-6 shadow-sm transition hover:border-sbi-blue/30 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sbi-blue text-white transition group-hover:scale-105">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-slate-800">{tile.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-sbi-muted">{tile.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-sbi-blue">
                {tile.cta} →
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <Link
          href="/tools/emi-calculator"
          className="rounded-2xl bg-gradient-to-br from-sbi-blue-dark to-sbi-blue p-6 text-white transition hover:opacity-95"
        >
          <h3 className="text-lg font-semibold">EMI Calculator</h3>
          <p className="mt-2 text-sm text-blue-100">
            Estimate Flexipay installments with published interest tiers.
          </p>
        </Link>
        <Link
          href="/tools/rewards-calculator"
          className="rounded-2xl bg-gradient-to-br from-indigo-900 to-sbi-blue p-6 text-white transition hover:opacity-95"
        >
          <h3 className="text-lg font-semibold">Rewards Calculator</h3>
          <p className="mt-2 text-sm text-blue-100">
            Estimate annual points and cash redemption value by card type.
          </p>
        </Link>
      </div>
    </div>
  );
}
