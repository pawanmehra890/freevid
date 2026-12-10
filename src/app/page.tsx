import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      hi: "/hi/",
      ta: "/ta/",
      te: "/te/",
      bn: "/bn/",
      mr: "/mr/",
      "x-default": "/",
    },
  },
  openGraph: {
    url: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
