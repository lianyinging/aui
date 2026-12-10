import type { ReactNode } from "react";
import { ComponentsSidebar } from "@/components/docs/ComponentsSidebar";
import { Footer } from "@/components/Footer";
import "@/components/docs/docs.css";

export default function ComponentsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="aui-docs-shell">
      <div className="mx-auto flex w-full max-w-[1280px] gap-8 px-6 pt-6 pb-10 max-lg:flex-col lg:pt-8">
        <ComponentsSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="min-w-0 flex-1">{children}</div>
          <Footer embedded />
        </div>
      </div>
    </div>
  );
}
