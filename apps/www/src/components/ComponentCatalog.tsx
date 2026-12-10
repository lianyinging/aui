import { CATALOG } from "@/data/components";
import { ComponentCard } from "./ComponentCard";

export function ComponentCatalog() {
  return (
    <section
      id="components"
      className="mx-auto flex max-w-[1280px] scroll-mt-20 flex-col gap-16 px-6 pt-8 pb-[120px]"
    >
      {CATALOG.map((section) => (
        <div key={section.title}>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="text-base font-medium tracking-[-0.01em] text-ab-text">
              {section.title}
            </h2>
            <span className="text-[13px] text-ab-subtle">
              {section.components.length} 个组件
            </span>
          </div>
          <div className="grid grid-cols-2 gap-6 max-[580px]:grid-cols-1">
            {section.components.map((component, index) => (
              <ComponentCard
                key={component.slug}
                component={component}
                index={index}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
