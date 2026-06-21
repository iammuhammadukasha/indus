import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { dashboardSections } from "@/lib/services";

export function ServiceSections() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-sbi-blue-dark">Service categories</h2>
        <p className="mt-2 max-w-2xl text-sbi-muted">
          Organized guides for every major SBI Card service area, with links to official channels.
        </p>
      </div>

      <div className="space-y-5">
        {dashboardSections.map((section, idx) => (
          <article
            key={section.id}
            className="overflow-hidden rounded-2xl border border-sbi-border bg-white shadow-sm"
          >
            <div className={`grid gap-0 lg:grid-cols-[1fr_1.2fr] ${idx % 2 === 1 ? "lg:[direction:rtl]" : ""}`}>
              <div className={`p-6 sm:p-8 ${idx % 2 === 1 ? "lg:[direction:ltr]" : ""}`}>
                <h3 className="text-xl font-semibold text-sbi-blue-dark">{section.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sbi-muted">{section.description}</p>
              </div>
              <div className={`divide-y divide-sbi-border border-t border-sbi-border lg:border-t-0 lg:border-l ${idx % 2 === 1 ? "lg:border-l-0 lg:border-r lg:[direction:ltr]" : ""}`}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 p-5 sm:p-6"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sbi-blue/10 text-sbi-blue">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-medium text-slate-800">{item.title}</p>
                          <p className="mt-0.5 text-sm text-sbi-muted">{item.description}</p>
                        </div>
                      </div>
                      <Link
                        href={item.href}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sbi-blue/10 px-3 py-2 text-xs font-semibold text-sbi-blue transition hover:bg-sbi-blue hover:text-white sm:text-sm"
                      >
                        {item.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
