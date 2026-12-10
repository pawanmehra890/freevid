import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function ShareTargetPage({
  searchParams,
}: {
  searchParams: { url?: string; text?: string; title?: string };
}) {
  const candidates = [searchParams?.url, searchParams?.text, searchParams?.title]
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0);

  for (const raw of candidates) {
    const match = raw.match(/https?:\/\/[^\s]+/i);
    if (match?.[0]) {
      redirect(`/?url=${encodeURIComponent(match[0])}`);
    }
  }

  redirect("/");
}
