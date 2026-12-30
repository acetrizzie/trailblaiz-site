import { Anton, Inter } from "next/font/google";
import type { ReactNode } from "react";

import "./blog.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`tb-blog ${anton.variable} ${inter.variable}`}>{children}</div>
  );
}
