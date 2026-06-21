"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Cake,
  Building2,
  Lock,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { validatePersonalInfo, type PersonalInfoPayload } from "@/lib/submissions";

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

export function PersonalInfoForm({ serviceId, serviceTitle }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    dateOfBirth: "",
    city: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload: PersonalInfoPayload = {
      serviceId,
      serviceTitle,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      mobile: form.mobile.replace(/\s/g, ""),
      dateOfBirth: form.dateOfBirth,
      city: form.city.trim(),
    };

    const validationError = validatePersonalInfo(payload);
    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { id?: string; error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "Submission failed. Please try again.");
      }

      sessionStorage.setItem(
        "submissionContext",
        JSON.stringify({
          submissionId: data.id,
          serviceId,
          serviceTitle,
          cardholderName: payload.fullName,
          mobile: payload.mobile,
        })
      );
      router.push(`/services/${serviceId}/card`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="px-6 pb-8 pt-2 sm:px-10">
      <div className="mb-6 flex items-center gap-2 text-[#33348E]">
        <Lock className="h-4 w-4" />
        <h2 className="text-base font-bold">Personal Information</h2>
      </div>

      <div className="space-y-4">
        <Field
          id="fullName"
          label="Full Name"
          icon={<User className="h-5 w-5" />}
          error={errors.fullName}
        >
          <input
            id="fullName"
            type="text"
            placeholder="Full Name *"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            autoComplete="name"
          />
        </Field>

        <Field
          id="email"
          label="Email Address"
          icon={<Mail className="h-5 w-5" />}
          error={errors.email}
        >
          <input
            id="email"
            type="email"
            placeholder="Email Address *"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            autoComplete="email"
          />
        </Field>

        <Field
          id="mobile"
          label="Mobile Number"
          icon={<Phone className="h-5 w-5" />}
          error={errors.mobile}
        >
          <input
            id="mobile"
            type="tel"
            placeholder="Mobile Number *"
            value={form.mobile}
            onChange={(e) => updateField("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            autoComplete="tel"
          />
        </Field>

        <Field
          id="dateOfBirth"
          label="Date of Birth"
          icon={<Cake className="h-5 w-5" />}
          error={errors.dateOfBirth}
        >
          <input
            id="dateOfBirth"
            type="date"
            value={form.dateOfBirth}
            onChange={(e) => updateField("dateOfBirth", e.target.value)}
            max="2008-01-01"
            min="1940-01-01"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </Field>

        <Field
          id="city"
          label="City"
          icon={<Building2 className="h-5 w-5" />}
          error={errors.city}
        >
          <input
            id="city"
            type="text"
            placeholder="City *"
            value={form.city}
            onChange={(e) => updateField("city", e.target.value)}
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            autoComplete="address-level2"
          />
        </Field>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        Indus Card Help ensures your data is securely stored and protected.
      </p>

      {submitError && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-700">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#33348E] py-4 text-base font-bold text-white transition hover:bg-[#2a2b75] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting...
          </>
        ) : (
          "Continue Securely"
        )}
      </button>

      <div className="mt-8 border-t border-slate-200 pt-6 text-center">
        <ShieldCheck className="mx-auto h-5 w-5 text-emerald-600" />
        <p className="mt-2 text-xs text-slate-500">
          Your information is encrypted with bank-grade SSL.
        </p>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
          By continuing, you agree to Indus Card Help&apos;s Terms of Service and Privacy Policy.
        </p>
      </div>
    </form>
  );
}
