import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_COMPONENTS, getComponent } from "@/data/components";
import { GuideDetail } from "@/components/docs/GuideDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ALL_COMPONENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) return { title: "组件 · AUI" };
  return {
    title: `${component.enName} ${component.name} · AUI`,
    description: component.description,
  };
}

export default async function ComponentPage({ params }: Props) {
  const { slug } = await params;
  const component = getComponent(slug);
  if (!component) notFound();

  return <GuideDetail component={component} />;
}
