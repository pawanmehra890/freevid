"use client";

// Christmas theme: halki girti barf + upar chhota banner. Date nikalte hi apne aap gayab.
import { useEffect, useState } from "react";
import { seasonalActive } from "@/config/seasonal";

const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 6 + ((i * 7) % 9),
  dur: 9 + ((i * 13) % 11),
  delay: -((i * 17) % 20),
  drift: ((i % 5) - 2) * 18,
  op: 0.45 + ((i * 3) % 5) / 10,
}));

export function SeasonalBanner({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  useEffect(() => setOn(seasonalActive()), []);
  if (!on) return null;
  return (
    <a
      href="/badhai-post/"
      className="block w-full bg-gradient-to-r from-red-700 via-red-600 to-emerald-700 px-3 py-2 text-center text-xs sm:text-sm font-semibold text-white hover:brightness-110"
    >
      🎄 Merry Christmas & Happy New Year 2027! Apne naam ka wish post, GIF ya video banaiye — Free{" "}
      <span className="ml-1 inline-block rounded-full bg-white/20 px-2 py-0.5 font-bold">Badhai Post →</span>
    </a>
  );
}

export function SeasonalSnow() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOn(seasonalActive() && !calm);
  }, []);
  if (!on) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <style>{`@keyframes fv-snow{0%{transform:translate3d(0,-10vh,0)}100%{transform:translate3d(var(--fv-drift),110vh,0)}}`}</style>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            top: 0,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            borderRadius: "50%",
            background: "#ffffff",
            boxShadow: "0 0 4px rgba(120,140,170,.9)",
            opacity: f.op,
            animation: `fv-snow ${f.dur}s linear ${f.delay}s infinite`,
            ["--fv-drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
