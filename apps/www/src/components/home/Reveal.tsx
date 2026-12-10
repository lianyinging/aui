"use client";

import {
  createElement,
  useEffect,
  useRef,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** rise | fade | scale | slide */
  variant?: "rise" | "fade" | "scale" | "slide";
  /** stagger direct children */
  stagger?: boolean;
  once?: boolean;
  href?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "href">;

export function Reveal({
  as = "div",
  children,
  className = "",
  variant = "rise",
  stagger = false,
  once = true,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.add("is-in");
        if (once) io.disconnect();
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: [
        "aui-home-reveal",
        `aui-home-reveal--${variant}`,
        stagger ? "aui-home-reveal--stagger" : "",
        className,
      ]
        .filter(Boolean)
        .join(" "),
    },
    children,
  );
}
