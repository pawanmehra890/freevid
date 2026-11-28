import React from "react";
import { TOOL_ROUTES } from "@/config/routes";
import { ArrowRight, Sparkles } from "lucide-react";

interface RelatedToolsProps {
  currentSlug: string;
  relatedSlugs: string[];
}

export default function RelatedTools({ currentSlug, relatedSlugs }: RelatedToolsProps) {
  const tools = relatedSlugs
    .map((slug) => TOOL_ROUTES[slug])
    .filter(Boolean);

  if (tools.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto pt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Recommended Video Downloaders</span>
        </h3>
        <a
          href="/video-tools/"
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
        >
          <span>All Downloaders</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <a
            key={tool.slug}
            href={`/${tool.slug}/`}
            className="glass-card rounded-2xl p-4 border border-zinc-200 hover:border-emerald-400/50 hover:bg-emerald-600/10 transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  {tool.platform.toUpperCase()}
                </span>
                {tool.badge && (
                  <span className="text-[9px] text-zinc-600">{tool.badge}</span>
                )}
              </div>
              <h4 className="text-sm font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
                {tool.name}
              </h4>
              <p className="text-xs text-zinc-600 mt-1 line-clamp-2">
                {tool.intro}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-emerald-600 group-hover:translate-x-1 transition-transform">
              <span>Open Tool</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
