import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

// instagram.com/p/ID → freevid.in/p/ID (video posts and carousels)
export default function InstagramPostShortcutPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params?.id?.trim();
  if (id && /^[a-zA-Z0-9_-]{5,30}$/.test(id)) {
    const target = `https://www.instagram.com/p/${id}/`;
    redirect(`/?url=${encodeURIComponent(target)}`);
  }
  redirect("/instagram-downloader/");
}
