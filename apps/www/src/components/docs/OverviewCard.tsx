import Link from "next/link";
import type { CatalogComponent } from "@/data/components";
import { PreviewBySlug } from "@/components/previews";

export function OverviewCard({ component }: { component: CatalogComponent }) {
  return (
    <Link href={`/components/${component.slug}`} className="aui-docs-card group">
      <div className="border-b border-[#f0f0f0] px-4 py-3">
        <div className="truncate text-[14px] font-semibold text-[#1a1a1a]">
          {component.enName} {component.name}
        </div>
        <div className="mt-0.5 truncate text-[12px] text-[#8c8c8c]">
          {component.description}
        </div>
      </div>
      <div className="relative flex h-[200px] items-center justify-center overflow-hidden bg-[#fafafa] p-5">
        <div
          inert
          aria-hidden
          className="pointer-events-none flex w-full max-w-[300px] scale-[0.88] items-center justify-center"
        >
          <PreviewBySlug slug={component.slug} />
        </div>
      </div>
    </Link>
  );
}
