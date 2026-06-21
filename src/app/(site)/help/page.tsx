import { FAQAccordion } from "@/components/help/FAQAccordion";
import { Phone, Mail, ExternalLink } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help & FAQ | Indus Card Help",
  description: "Frequently asked questions about SBI Credit Card services, security, EMIs, and rewards.",
};

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-sbi-blue-dark">Help & FAQ</h1>
      <p className="mt-3 text-sbi-muted">
        Answers to common questions about SBI Credit Card services. For account-specific issues,
        contact official SBI Card support.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-sbi-border bg-white p-4 text-center">
          <Phone className="mx-auto h-6 w-6 text-sbi-blue" />
          <p className="mt-2 text-sm font-semibold">1860 180 1290</p>
          <p className="text-xs text-sbi-muted">Toll-free helpline</p>
        </div>
        <div className="rounded-xl border border-sbi-border bg-white p-4 text-center">
          <Phone className="mx-auto h-6 w-6 text-sbi-blue" />
          <p className="mt-2 text-sm font-semibold">39 02 02 02</p>
          <p className="text-xs text-sbi-muted">Alternate number</p>
        </div>
        <a
          href="https://www.sbicard.com"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-sbi-border bg-white p-4 text-center transition hover:border-sbi-blue/40"
        >
          <ExternalLink className="mx-auto h-6 w-6 text-sbi-blue" />
          <p className="mt-2 text-sm font-semibold">sbicard.com</p>
          <p className="text-xs text-sbi-muted">Official portal</p>
        </a>
      </div>

      <div className="mt-10">
        <FAQAccordion />
      </div>

      <section className="mt-12 rounded-2xl border border-sbi-border bg-slate-50 p-6">
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-sbi-blue" />
          <h2 className="font-semibold text-slate-800">Privacy & terms</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-sbi-muted">
          Indus Card Help does not collect, store, or transmit credit card numbers, CVV codes, OTPs,
          or personal financial data. This site provides educational content and calculators only.
          We are not affiliated with SBI Card or State Bank of India. Always verify information on
          the official SBI Card website before making financial decisions.
        </p>
      </section>
    </div>
  );
}
