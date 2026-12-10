import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

type LogoProps = {
  className?: string;
  /** Show “AUI” wordmark next to the mark */
  showWordmark?: boolean;
  /** Mark size in pixels */
  size?: number;
};

export function Logo({
  className = "",
  showWordmark = true,
  size = 28,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 text-ab-text ${className}`}>
      <Image
        src={withBasePath("/brand/logo.png")}
        alt=""
        width={size}
        height={size}
        className="rounded-[7px] object-cover"
        style={{ width: size, height: size }}
        priority
      />
      {showWordmark && (
        <span
          className="font-semibold tracking-[-0.03em]"
          style={{ fontSize: Math.max(14, Math.round(size * 0.55)) }}
        >
          AUI
        </span>
      )}
    </span>
  );
}
