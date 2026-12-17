import type { Metadata } from "next";
import ResetPassword from "@/components/portal/ResetPassword";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Set a new password · 24 Frames", robots: { index: false, follow: false } };

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  return <ResetPassword token={typeof t === "string" && t.length < 100 ? t : ""} />;
}
