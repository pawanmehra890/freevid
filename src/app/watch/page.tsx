import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function WatchShortcutPage({
  searchParams,
}: {
  searchParams: { v?: string };
}) {
  const videoId = searchParams?.v?.trim();
  if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
    const target = `https://www.youtube.com/watch?v=${videoId}`;
    redirect(`/?url=${encodeURIComponent(target)}`);
  }
  redirect("/");
}
