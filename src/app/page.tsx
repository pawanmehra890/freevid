import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      hi: "/hi/",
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
