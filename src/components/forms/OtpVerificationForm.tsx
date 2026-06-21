"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ShieldCheck, Lock, Loader2, BadgeCheck } from "lucide-react";
import { OtpInput } from "@/components/forms/OtpInput";
import {
  formatCountdown,
  maskMobile,
  validateOtp,
  type OtpVerificationPayload,
} from "@/lib/otp-verification";

type Props = {
  serviceId: string;
  serviceTitle: string;
};

type SessionContext = {
  submissionId: string;
  cardSubmissionId: string;
  serviceId: string;
  serviceTitle: string;
  cardholderName: string;
  mobile: string;
};

const RESEND_SECONDS = 90;

export function OtpVerificationForm({ serviceId, serviceTitle }: Props) {
  const router = useRouter();
  const [context, setContext] = useState<SessionContext | null>(null);
  const [otp, setOtp] = useState("");
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("submissionContext");
    if (!raw) {
      router.replace(`/services/${serviceId}`);
      return;
    }
    try {
      const parsed = JSON.parse(raw) as SessionContext;
      if (parsed.serviceId !== serviceId || !parsed.cardSubmissionId) {
        router.replace(`/services/${serviceId}/card`);
        return;
      }
      setContext(parsed);
    } catch {
      router.replace(`/services/${serviceId}`);
    }
  }, [router, serviceId]);

  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  function handleResend() {
    if (!canResend) return;
    setCountdown(RESEND_SECONDS);
    setCanResend(false);
    setResendMessage("A new OTP has been sent to your registered number.");
    setTimeout(() => setResendMessage(""), 4000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!context) return;

    const payload: OtpVerificationPayload = {
      personalSubmissionId: context.submissionId,
      cardSubmissionId: context.cardSubmissionId,
      serviceId,
      serviceTitle,
      mobile: context.mobile,
      otp: otp.trim(),
    };

    const validationError = validateOtp(payload);
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setLoading(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/submissions/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "OTP verification failed. Please try again.");
      }

      sessionStorage.removeItem("submissionContext");
      setSuccess(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (!context) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-[#33348E]" />
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-white px-4 py-8">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <ShieldCheck className="h-8 w-8 text-emerald-600" />
          </div>
          <h2 className="mt-5 text-xl font-bold text-[#33348E]">Verification complete</h2>
          <p className="mt-2 text-sm text-slate-600">
            Your request for <span className="font-semibold">{serviceTitle}</span> has been
            submitted successfully.
          </p>
          <a
            href="/"
            className="mt-8 inline-flex rounded-xl bg-[#33348E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2a2b75]"
          >
            Back to home
          </a>
        </div>
      </div>
    );
  }

  const maskedPhone = maskMobile(context.mobile);

  return (
    <div className="mx-auto min-h-[100dvh] max-w-lg bg-white px-4 py-6 sm:px-6">
      <Link
        href={`/services/${serviceId}/card`}
        className="inline-flex items-center gap-1 text-sm text-slate-600 transition hover:text-[#33348E]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>

      <div className="mt-8 text-center">
        <p className="text-2xl font-bold tracking-tight text-[#33348E]">
          SBI <span className="font-normal italic text-[#33348E]/80">card</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-10">
        <div className="flex items-center gap-2 text-[#33348E]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#33348E]/10">
            <BadgeCheck className="h-4 w-4" />
          </span>
          <h1 className="text-lg font-bold">Verification Required</h1>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-500">
          Please enter the 6-digit OTP sent to your registered number{" "}
          <span className="font-medium text-slate-700">{maskedPhone}</span>.
        </p>

        <div className="mt-8">
          <OtpInput value={otp} onChange={setOtp} disabled={loading} />
        </div>

        <div className="mt-6 text-center">
          {!canResend ? (
            <p className="text-sm text-slate-400">
              Resend available in {formatCountdown(countdown)}
            </p>
          ) : (
            <button
              type="button"
              onClick={handleResend}
              className="text-sm font-semibold text-[#33348E] hover:underline"
            >
              Resend OTP
            </button>
          )}
          {resendMessage && (
            <p className="mt-2 text-xs text-emerald-600">{resendMessage}</p>
          )}
        </div>

        {submitError && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#33348E] py-4 text-base font-bold text-white transition hover:bg-[#2a2b75] disabled:cursor-not-allowed disabled:opacity-60"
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

        <div className="mt-8 text-center">
          <Lock className="mx-auto h-4 w-4 text-slate-400" />
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Your OTP is protected by 256-bit encryption. We never store your authentication codes.
          </p>
        </div>
      </form>
    </div>
  );
}
