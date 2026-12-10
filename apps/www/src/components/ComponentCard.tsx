import Link from "next/link";
import type { CatalogComponent } from "@/data/components";
import { PreviewBySlug } from "./previews";

export function ComponentCard({
  component,
  index,
}: {
  component: CatalogComponent;
  index: number;
}) {
  const delay = Math.min(index, 7) * 40;

  return (
    <div
      className="card-enter relative flex flex-col overflow-visible rounded-ab-lg bg-[#FBFBFB] shadow-ab-card transition-shadow duration-200 ease-[var(--ease-ab-smooth)] hover:shadow-ab-elevated"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="relative rounded-ab-lg bg-ab-surface shadow-[0_1px_2px_rgba(0,0,0,0.03),0_2px_4px_rgba(0,0,0,0.012)]">
        <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-[inherit] p-10">
          <div
            className={`flex w-full max-w-[520px] items-center justify-center ${
              component.slug === "ai-agent-input" || component.slug === "input-cabin-pro"
                ? "pointer-events-auto relative z-[2]"
                : "pointer-events-none"
            }`}
          >
            <PreviewBySlug slug={component.slug} />
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-px z-[3] h-[14px] overflow-hidden">
          <div className="absolute inset-x-0 bottom-px h-[280px] rounded-ab-lg shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]" />
        </div>
      </div>

      <div className="flex flex-col gap-px px-4 py-3.5">
        <span className="text-sm font-semibold text-ab-text">{component.name}</span>
        <span className="text-xs text-ab-subtle">
          {component.variants} 个变体
        </span>
      </div>

      <Link
        href={`/components/${component.slug}`}
        className="absolute inset-0 z-[1] rounded-[inherit]"
        aria-label={`${component.name}，${component.variants} 个变体`}
      />
    </div>
  );
}
