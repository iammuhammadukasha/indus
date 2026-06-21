"use client";

import { CreditCard } from "lucide-react";
import {
  displayCardNumber,
  displayExpiry,
  displayName,
} from "@/lib/card-verification";

type Props = {
  cardNumber: string;
  cardholderName: string;
  expiry: string;
  cvv: string;
  flipped: boolean;
  onFlip: () => void;
};

export function CreditCardPreview({
  cardNumber,
  cardholderName,
  expiry,
  cvv,
  flipped,
  onFlip,
}: Props) {
  return (
    <button
      type="button"
      onClick={onFlip}
      className="group mx-auto block w-full max-w-sm perspective-[1000px] text-left"
      aria-label={flipped ? "Show card front" : "Show card back for CVV"}
    >
      <div
        className={`relative h-52 w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a3a8a] via-[#2563b5] to-[#0891b2] p-6 text-white shadow-lg [backface-visibility:hidden]">
          <div className="flex items-start justify-between">
            <CreditCard className="h-8 w-8 opacity-90" />
            <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/80">
              SBI Card
            </span>
          </div>

          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-wider text-white/60">Card Number</p>
            <p className="mt-1 font-mono text-lg font-semibold tracking-widest sm:text-xl">
              {displayCardNumber(cardNumber)}
            </p>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-wider text-white/60">Cardholder Name</p>
              <p className="mt-1 truncate text-sm font-bold uppercase tracking-wide sm:text-base">
                {displayName(cardholderName)}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[10px] uppercase tracking-wider text-white/60">Expiry</p>
              <p className="mt-1 font-mono text-sm font-semibold">{displayExpiry(expiry)}</p>
            </div>
          </div>

          <p className="mt-4 text-center text-[10px] text-white/50 opacity-0 transition group-hover:opacity-100">
            Tap the card to see CVV side
          </p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#172554] to-[#1e40af] shadow-lg [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="mt-6 h-10 bg-black/80" />
          <div className="px-6 pt-6">
            <div className="ml-auto w-44 rounded-md bg-white/95 px-4 py-3 text-right">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">CVV</p>
              <p className="mt-1 font-mono text-lg font-bold tracking-widest text-slate-800">
                {cvv ? "•".repeat(cvv.length) : "•••"}
              </p>
            </div>
            <p className="mt-6 text-center text-[10px] text-white/50">
              Note: CVV hidden for security on card preview
            </p>
            <p className="mt-2 text-center text-[10px] text-white/40">
              Tap to go back
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
