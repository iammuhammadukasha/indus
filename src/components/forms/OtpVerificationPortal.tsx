"use client";

import { useEffect, useState } from "react";
import { OtpVerificationForm } from "@/components/forms/OtpVerificationForm";

type Props = {
  serviceId: string;
  serviceTitle: string;
};

export function OtpVerificationPortal({ serviceId, serviceTitle }: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-[100dvh] bg-white" suppressHydrationWarning />
    );
  }

  return <OtpVerificationForm serviceId={serviceId} serviceTitle={serviceTitle} />;
}
