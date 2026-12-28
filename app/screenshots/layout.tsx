import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "App Store Screenshots",
  robots: { index: false, follow: false },
};

export default function ScreenshotsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#050508] text-white antialiased">
      {children}
    </div>
  );
}
