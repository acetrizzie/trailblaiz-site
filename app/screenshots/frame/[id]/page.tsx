import { notFound } from "next/navigation";

import { AppStoreScreenshot } from "@/components/screenshots/AppStoreScreenshot";
import { APP_STORE_SCREENSHOTS } from "@/lib/app-store-screenshots";

export function generateStaticParams() {
  return APP_STORE_SCREENSHOTS.map((s) => ({ id: String(s.id) }));
}

export default async function FrameExportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const config = APP_STORE_SCREENSHOTS.find((s) => s.id === Number(id));
  if (!config) notFound();

  // Always the settled final frame — this route feeds the PNG export script.
  // To eyeball the animated version of a mock at full size, see /screenshots
  // ("All Demo Scenes" grid runs every scene with animation on).
  return (
    <div className="bg-black">
      <AppStoreScreenshot config={config} previewScale={1} forExport />
    </div>
  );
}
