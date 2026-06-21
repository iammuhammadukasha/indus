import Link from "next/link";
import { Phone, Mail, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-sbi-border bg-sbi-blue-dark text-slate-200">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-white">Indus Card Help</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              An independent guide for SBI Credit Card services. We provide calculators,
              step-by-step guides, and FAQs. Always use official channels for account access.
            </p>
            <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
              Not affiliated with SBI Card or State Bank of India.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Quick links</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-white">
                  All services
                </Link>
              </li>
              <li>
                <Link href="/tools/emi-calculator" className="hover:text-white">
                  EMI calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/rewards-calculator" className="hover:text-white">
                  Rewards calculator
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-white">
                  Help & FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Official contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>1860 180 1290 (Toll-free)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>39 02 02 02</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>Via sbicard.com contact form</span>
              </li>
              <li>
                <a
                  href="https://www.sbicard.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sbi-blue-light hover:text-white"
                >
                  sbicard.com
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Indus Card Help. For educational purposes only.
          </p>
          <div className="flex gap-4">
            <Link href="/help" className="hover:text-slate-200">
              Privacy
            </Link>
            <Link href="/help" className="hover:text-slate-200">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
