import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function LiveShortcutPage({
  params,
}: {
  params: { id: string };
}) {
  const id = params?.id?.trim();
  if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
    const target = `https://www.youtube.com/live/${id}`;
    redirect(`/?url=${encodeURIComponent(target)}`);
  }
  redirect("/");
}
