"use client";

import { Sender, InputCabinPro, Orb, Orbs, type OrbVariant } from "@aui/react";
import { PreviewBySlug } from "@/components/previews";
import {
  BubbleDemoBasic,
  BubbleDemoLoading,
  BubbleDemoVariantShape,
  BubbleDemoPlacement,
  BubbleDemoList,
} from "@/components/docs/bubble/BubbleDemos";

export function LibraryDemo({
  slug,
  variantId,
}: {
  slug: string;
  variantId?: string;
}) {
  if (slug === "bubble") {
    if (variantId === "loading") return <BubbleDemoLoading />;
    if (variantId === "variant-shape") return <BubbleDemoVariantShape />;
    if (variantId === "placement") return <BubbleDemoPlacement />;
    if (variantId === "list") return <BubbleDemoList />;
    return (
      <div className="w-full max-w-[640px]">
        <BubbleDemoBasic />
      </div>
    );
  }

  if (slug === "ai-agent-input") {
    return (
      <div className="w-full max-w-[720px]">
        <Sender compact={variantId === "compact"} />
      </div>
    );
  }

  if (slug === "input-cabin-pro") {
    return (
      <div className="aui-docs-cabin-demo flex w-full max-w-[760px] min-h-[360px] items-end pb-2 pt-40">
        <InputCabinPro
          key={variantId ?? "default"}
          compact={variantId === "compact"}
          defaultRecording={variantId === "recording"}
          defaultLoading={variantId === "running"}
          defaultValue={
            variantId === "recording"
              ? ""
              : variantId === "running"
                ? "正在根据工作区文件生成方案…"
                : variantId === "compact"
                  ? "/review 帮我继续完善这个方案"
                  : "/review 请审查这段实现，并指出风险点"
          }
          defaultAttachments={
            variantId === "default" || variantId === "compact"
              ? [{ id: "demo-file", name: "Composer.tsx", kind: "file" }]
              : undefined
          }
          defaultSkill={
            variantId === "default" || variantId === "compact" ? "review" : null
          }
        />
      </div>
    );
  }

  if (slug === "orbs") {
    if (variantId && variantId !== "all") {
      return <Orb variant={variantId as OrbVariant} />;
    }
    return (
      <div className="w-full max-w-[480px] scale-110">
        <Orbs />
      </div>
    );
  }

  // Detail pages always use large preview stage
  return <PreviewBySlug slug={slug} size="lg" />;
}
