import type { Metadata } from "next";
import "swiper/css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Goyal Infotech — Hire Better",
  description: "People-first hiring and HR solutions for teams that want to grow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
