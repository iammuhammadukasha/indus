"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, CreditCard } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/tools/emi-calculator", label: "EMI Calculator" },
  { href: "/tools/rewards-calculator", label: "Rewards" },
  { href: "/help", label: "Help" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sbi-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sbi-blue text-white">
            <CreditCard className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-sbi-blue-dark">Indus Card Help</p>
            <p className="text-[11px] text-sbi-muted">Independent SBI Card guide</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sbi-blue/10 text-sbi-blue"
                    : "text-slate-600 hover:bg-slate-100 hover:text-sbi-blue-dark"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="https://www.sbicard.com"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-lg bg-sbi-blue px-4 py-2 text-sm font-medium text-white transition hover:bg-sbi-blue-dark"
          >
            Official Login
          </a>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-600 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-sbi-border bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.sbicard.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-sbi-blue px-3 py-2.5 text-center text-sm font-medium text-white"
            >
              Official Login
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
