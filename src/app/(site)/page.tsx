import { Hero } from "@/components/home/Hero";
import { PromoCarousel } from "@/components/home/PromoCarousel";
import { ServiceSections } from "@/components/home/ServiceSections";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import Link from "next/link";
import { Smartphone, ShieldAlert } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PromoCarousel />

      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-sbi-border bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-slate-800">Official SBI Card App</h3>
              <p className="mt-1 text-sm text-sbi-muted">
                Download only from Google Play or the App Store. Never sideload APK files from
                unknown sources.
              </p>
              <a
                href="https://www.sbicard.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-semibold text-sbi-blue hover:underline"
              >
                Get official app links →
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-semibold text-amber-900">Stay safe online</h3>
              <p className="mt-1 text-sm text-amber-800">
                Legitimate SBI services never ask for CVV or OTP on third-party sites. We provide
                guides and calculators only.
              </p>
              <Link
                href="/help"
                className="mt-3 inline-block text-sm font-semibold text-amber-900 hover:underline"
              >
                Read security FAQ →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceSections />
      <ServicesGrid />
    </>
  );
}
