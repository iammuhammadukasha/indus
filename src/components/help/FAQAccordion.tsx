"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/lib/faq";

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const categories = [...new Set(faqItems.map((item) => item.category))];

  return (
    <div className="space-y-10">
      {categories.map((category) => {
        const items = faqItems.filter((item) => item.category === category);
        return (
          <section key={category}>
            <h2 className="text-lg font-semibold text-sbi-blue-dark">{category}</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => {
                const globalIndex = faqItems.indexOf(item);
                const isOpen = openIndex === globalIndex;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-xl border border-sbi-border bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-medium text-slate-800">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-sbi-muted transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-sbi-border px-5 py-4 text-sm leading-relaxed text-sbi-muted">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
