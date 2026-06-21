import { notFound } from "next/navigation";
import { OtpVerificationPortal } from "@/components/forms/OtpVerificationPortal";
import { getAllServiceIds, getServiceById } from "@/lib/services";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return getAllServiceIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) return { title: "Service not found" };
  return {
    title: `OTP Verification | ${service.title}`,
    description: "Enter the OTP sent to your registered mobile number.",
  };
}

export default async function OtpVerificationPage({ params }: Props) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  return <OtpVerificationPortal serviceId={service.id} serviceTitle={service.title} />;
}
