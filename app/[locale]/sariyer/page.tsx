import type { Locale } from "@/i18n/routing";
import { redirect } from "@/i18n/navigation";

// The old single-branch placeholder now lives under the locations page.
export default async function SariyerPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  redirect({ href: "/lokasyonlar", locale });
}
