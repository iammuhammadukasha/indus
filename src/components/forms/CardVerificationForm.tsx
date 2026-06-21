"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  CreditCard,
  Calendar,
  Lock,
  CircleDollarSign,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { CreditCardPreview } from "@/components/forms/CreditCardPreview";
import {
  formatCardNumber,
  formatExpiry,
  validateCardVerification,
  type CardVerificationPayload,
} from "@/lib/card-verification";

type Props = {
  serviceId: string;
  serviceTitle: string;
};

type FieldProps = {
  id: string;
  label: string;
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
};

function Field({ id, label, icon, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5 transition focus-within:border-[#33348E] focus-within:ring-2 focus-within:ring-[#33348E]/15 ${
          error ? "border-red-400" : "border-slate-200"
        }`}
      >
        <span className="text-slate-400">{icon}</span>
        {children}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

type SessionContext = {
  submissionId: string;
  serviceId: string;
  serviceTitle: string;
  cardholderName: string;
  mobile: string;
  cardSubmissionId?: string;
};

export function CardVerificationForm({ serviceId, serviceTitle }: Props) {
  const router = useRouter();
  const [context, setContext] = useState<SessionContext | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [form, setForm] = useState({
    cardholderName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    totalLimit: "",
    availableLimit: "",
  });
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("submissionContext");
    if (!raw) {
      router.replace(`/services/${serviceId}`);
      return;
    }
    try {
      const parsed = JSON.parse(raw) as SessionContext;
      if (parsed.serviceId !== serviceId) {
        router.replace(`/services/${serviceId}`);
        return;
      }
      setContext(parsed);
      setForm((prev) => ({
        ...prev,
        cardholderName: parsed.cardholderName ?? "",
      }));
    } catch {
      router.replace(`/services/${serviceId}`);
    }
  }, [router, serviceId]);

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSubmitError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!context) return;

    const payload: CardVerificationPayload = {
      personalSubmissionId: context.submissionId,
      serviceId,
      serviceTitle,
      cardholderName: form.cardholderName.trim(),
      cardNumber: form.cardNumber.replace(/\s/g, ""),
      expiry: form.expiry.trim(),
      cvv: form.cvv.trim(),
      totalLimit: form.totalLimit.replace(/,/g, ""),
      availableLimit: form.availableLimit.replace(/,/g, ""),
    };

    const validationError = validateCardVerification(payload);
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/submissions/card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { id?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "Verification failed. Please try again.");
      }

      sessionStorage.setItem(
        "submissionContext",
        JSON.stringify({
          ...context,
          cardSubmissionId: data.id,
        })
      );
      router.push(`/services/${serviceId}/otp`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (!context) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-[#eef0f8]">
        <Loader2 className="h-8 w-8 animate-spin text-[#33348E]" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg px-4 py-8">
      <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="bg-[#33348E] px-6 py-8 text-center text-white">
          <CreditCard className="mx-auto h-8 w-8" />
          <h1 className="mt-3 text-xl font-bold">Card Verification</h1>
          <p className="mt-1 text-sm text-blue-100">Secure 256-bit SSL Encryption</p>
        </div>

        <div className="px-6 pt-6">
          <p className="text-center text-sm text-slate-500">
            Please provide your SBI credit card details below to complete verification.
          </p>

          <div className="mt-6">
            <CreditCardPreview
              cardNumber={form.cardNumber}
              cardholderName={form.cardholderName}
              expiry={form.expiry}
              cvv={form.cvv}
              flipped={flipped}
              onFlip={() => setFlipped((prev) => !prev)}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-8 pt-6">
          <Field id="cardholderName" label="Cardholder Name" icon={<User className="h-5 w-5" />}>
            <input
              id="cardholderName"
              type="text"
              placeholder="Cardholder Name"
              value={form.cardholderName}
              onChange={(e) => updateField("cardholderName", e.target.value)}
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              autoComplete="cc-name"
            />
          </Field>

          <Field id="cardNumber" label="Card Number" icon={<CreditCard className="h-5 w-5" />}>
            <input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              placeholder="Card Number"
              value={form.cardNumber}
              onChange={(e) => updateField("cardNumber", formatCardNumber(e.target.value))}
              className="w-full bg-transparent font-mono text-sm text-slate-800 outline-none placeholder:text-slate-400"
              autoComplete="cc-number"
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field id="expiry" label="Expiry" icon={<Calendar className="h-5 w-5" />}>
              <input
                id="expiry"
                type="text"
                inputMode="numeric"
                placeholder="MM/YY"
                value={form.expiry}
                onChange={(e) => updateField("expiry", formatExpiry(e.target.value))}
                className="w-full bg-transparent font-mono text-sm text-slate-800 outline-none placeholder:text-slate-400"
                autoComplete="cc-exp"
              />
            </Field>

            <Field id="cvv" label="CVV" icon={<Lock className="h-5 w-5" />}>
              <input
                id="cvv"
                type="password"
                inputMode="numeric"
                placeholder="CVV"
                value={form.cvv}
                onFocus={() => setFlipped(true)}
                onBlur={() => setFlipped(false)}
                onChange={(e) =>
                  updateField("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                className="w-full bg-transparent font-mono text-sm text-slate-800 outline-none placeholder:text-slate-400"
                autoComplete="cc-csc"
              />
            </Field>
          </div>

          <Field id="totalLimit" label="Total Limit" icon={<CircleDollarSign className="h-5 w-5" />}>
            <input
              id="totalLimit"
              type="text"
              inputMode="numeric"
              placeholder="Total Limit"
              value={form.totalLimit}
              onChange={(e) =>
                updateField("totalLimit", e.target.value.replace(/[^\d,]/g, ""))
              }
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </Field>

          <Field
            id="availableLimit"
            label="Available Limit"
            icon={<CircleDollarSign className="h-5 w-5" />}
          >
            <input
              id="availableLimit"
              type="text"
              inputMode="numeric"
              placeholder="Available Limit"
              value={form.availableLimit}
              onChange={(e) =>
                updateField("availableLimit", e.target.value.replace(/[^\d,]/g, ""))
              }
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </Field>

          {submitError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#33348E] py-4 text-base font-bold text-white transition hover:bg-[#2a2b75] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <ShieldCheck className="h-5 w-5" />
                Verify Securely
              </>
            )}
          </button>

          <div className="border-t border-slate-200 pt-4 text-center">
            <Lock className="mx-auto h-4 w-4 text-emerald-600" />
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              Your information is encrypted and securely transmitted. SBI follows international
              PCI-DSS compliance for all transactions.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
