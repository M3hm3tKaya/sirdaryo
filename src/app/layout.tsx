import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sirdaryo - IT Danışmanlık & Teknoloji Hizmetleri",
    template: "%s | Sirdaryo",
  },
  description:
    "İş süreçlerinizi optimize ediyor, teknoloji altyapınızı güçlendiriyor ve dijital geleceğinizi birlikte inşa ediyoruz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
