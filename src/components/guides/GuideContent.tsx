import Link from "next/link";
import { ExternalLink, Phone, Lightbulb } from "lucide-react";
import type { Guide } from "@/lib/guides";

export function GuideContent({ guide }: { guide: Guide }) {
  return (
    <article>
      <header className="rounded-2xl bg-gradient-to-br from-sbi-blue-dark to-sbi-blue p-8 text-white">
        <p className="text-sm text-blue-200">Step-by-step guide</p>
        <h1 className="mt-2 text-3xl font-bold">{guide.title}</h1>
        <p className="mt-3 max-w-2xl text-blue-100">{guide.summary}</p>
      </header>

      <div className="mt-8 space-y-4">
        {guide.steps.map((step, index) => (
          <div
            key={step.title}
            className="flex gap-4 rounded-2xl border border-sbi-border bg-white p-5 shadow-sm sm:p-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sbi-blue text-sm font-bold text-white">
              {index + 1}
            </span>
            <div>
              <h2 className="font-semibold text-slate-800">{step.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-sbi-muted">{step.body}</p>
            </div>
          </div>
        ))}
      </div>

      {guide.tips && guide.tips.length > 0 && (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-center gap-2 text-amber-800">
            <Lightbulb className="h-5 w-5" />
            <h2 className="font-semibold">Tips</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-amber-900">
            {guide.tips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span className="text-amber-600">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          href={guide.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-sbi-border bg-white p-5 shadow-sm transition hover:border-sbi-blue/40"
        >
          <div>
            <p className="text-sm text-sbi-muted">Official portal</p>
            <p className="font-semibold text-sbi-blue">Open sbicard.com</p>
          </div>
          <ExternalLink className="h-5 w-5 text-sbi-blue" />
        </a>
        <div className="flex items-center justify-between rounded-2xl border border-sbi-border bg-white p-5 shadow-sm">
          <div>
            <p className="text-sm text-sbi-muted">Customer care</p>
            <p className="font-semibold text-slate-800">{guide.helpline}</p>
          </div>
          <Phone className="h-5 w-5 text-sbi-blue" />
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-sbi-border bg-slate-50 p-4 text-sm text-sbi-muted">
        <p>
          This guide is for informational purposes. For account-specific actions, always use the{" "}
          <a
            href="https://www.sbicard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sbi-blue hover:underline"
          >
            official SBI Card website
          </a>{" "}
          or mobile app. We never collect card numbers, CVV, or OTP.
        </p>
      </div>

      <div className="mt-6">
        <Link href="/services" className="text-sm font-semibold text-sbi-blue hover:text-sbi-blue-dark">
          ← Back to all services
        </Link>
      </div>
    </article>
  );
}
