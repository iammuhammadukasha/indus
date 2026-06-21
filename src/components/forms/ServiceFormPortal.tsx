"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";

type Props = {
  serviceId: string;
  serviceTitle: string;
};

function FormShell({ serviceId, serviceTitle }: Props) {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="bg-[#33348E] px-6 pb-8 pt-10 text-center text-white">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-2 ring-white/30">
            <Image
              src="/sbi-logo.svg"
              alt="SBI"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
          </div>
          <h1 className="mt-5 text-xl font-bold sm:text-2xl">Welcome to Indus Card Portal</h1>
          <p className="mt-1.5 text-sm text-blue-100">Your trusted partner for secure banking</p>
        </div>

        <div className="px-6 pt-6 text-center">
          <p className="text-sm text-slate-500">Enter your personal details below to</p>
          <p className="mt-1 text-lg font-bold text-[#33348E]">{serviceTitle}</p>
        </div>

        <PersonalInfoForm serviceId={serviceId} serviceTitle={serviceTitle} />
      </div>
    </div>
  );
}

export function ServiceFormPortal({ serviceId, serviceTitle }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="flex min-h-[100dvh] items-center justify-center bg-[#eef0f8] px-4 py-8"
        suppressHydrationWarning
      >
        <div
          className="w-full max-w-md animate-pulse overflow-hidden rounded-2xl bg-white shadow-xl"
          suppressHydrationWarning
        >
          <div className="h-52 bg-[#33348E]/70" />
          <div className="space-y-4 p-6">
            <div className="mx-auto h-4 w-2/3 rounded bg-slate-200" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
            <div className="h-12 rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  return <FormShell serviceId={serviceId} serviceTitle={serviceTitle} />;
}
