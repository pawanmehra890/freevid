import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// instagram.com/reels/ID → freevid.in/reels/ID (same shortcut as /reel/ID)
export default function ReelsShortcutPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params?.id?.trim();
  if (id && /^[a-zA-Z0-9_-]{5,30}$/.test(id)) {
    const target = `https://www.instagram.com/reel/${id}/`;
    redirect(`/?url=${encodeURIComponent(target)}`);
  }
  redirect("/instagram-reels-downloader/");
}
