import { notFound } from "next/navigation";
import { CardVerificationPortal } from "@/components/forms/CardVerificationPortal";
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
    title: `Card Verification | ${service.title}`,
    description: `Verify your card details for ${service.title}.`,
  };
}

export default async function CardVerificationPage({ params }: Props) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  return <CardVerificationPortal serviceId={service.id} serviceTitle={service.title} />;
}
