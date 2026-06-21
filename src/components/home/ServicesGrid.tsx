import Link from "next/link";
import { serviceTiles } from "@/lib/services";

export function ServicesGrid() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-sbi-blue-dark">All services</h2>
            <p className="mt-2 text-sbi-muted">Quick access to every card service guide.</p>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-sbi-blue hover:text-sbi-blue-dark"
          >
            View full services page →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.id}
                href={tile.href}
                className="group rounded-2xl border border-sbi-border bg-slate-50 p-5 transition hover:border-sbi-blue/30 hover:bg-white hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sbi-blue text-white transition group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-800">{tile.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-sbi-muted">{tile.description}</p>
                <span className="mt-4 inline-block text-sm font-medium text-sbi-blue">
                  {tile.cta} →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
