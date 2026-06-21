"use client";

import { useEffect, useState } from "react";
import { CardVerificationForm } from "@/components/forms/CardVerificationForm";

type Props = {
  serviceId: string;
  serviceTitle: string;
};

export function CardVerificationPortal({ serviceId, serviceTitle }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="flex min-h-[100dvh] items-center justify-center bg-[#eef0f8]"
        suppressHydrationWarning
      >
        <div
          className="h-52 w-full max-w-lg animate-pulse rounded-2xl bg-white/80 shadow-xl"
          suppressHydrationWarning
        />
      </div>
    );
  }

  return <CardVerificationForm serviceId={serviceId} serviceTitle={serviceTitle} />;
}
