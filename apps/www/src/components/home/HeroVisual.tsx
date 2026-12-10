"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

export function HeroVisual() {
  return (
    <div className="aui-hero-visual" aria-hidden>
      <div className="aui-hero-visual__glow aui-hero-visual__glow--cyan" />
      <div className="aui-hero-visual__glow aui-hero-visual__glow--blue" />

      <div className="aui-hero-visual__orb">
        <Image
          src={withBasePath("/brand/logo.png")}
          alt=""
          width={340}
          height={340}
          className="aui-hero-visual__logo"
          priority
        />
        <div className="aui-hero-visual__spark" />
      </div>
    </div>
  );
}
