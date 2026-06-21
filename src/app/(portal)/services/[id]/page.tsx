import { notFound } from "next/navigation";
import { ServiceFormPortal } from "@/components/forms/ServiceFormPortal";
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
    title: `${service.title} | Indus Card Portal`,
    description: `Submit your details to proceed with ${service.title}.`,
  };
}

export default async function ServiceFormPage({ params }: Props) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  return <ServiceFormPortal serviceId={service.id} serviceTitle={service.title} />;
}
