import { redirect, notFound } from "next/navigation";
import certificatesData from "@/data/certificates.json";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CertificateSingularRedirectPage({ params }: PageProps) {
  const { id } = await params;
  const url = (certificatesData as Record<string, string>)[id];

  if (!url) {
    notFound();
  }

  redirect(url);
}

