import type { CSSProperties } from "react";
import "../styles/tokens.css";
import "./bot-avatar.css";

export type BotAvatarProps = {
  className?: string;
  glyph?: string;
  style?: CSSProperties;
};

export function BotAvatar({ className = "", glyph = "✦", style }: BotAvatarProps) {
  return (
    <span className={["aui-bot-avatar", className].filter(Boolean).join(" ")} style={style} aria-hidden>
      {glyph}
    </span>
  );
}

export type BotAvatarsProps = {
  className?: string;
  glyphs?: string[];
};

export function BotAvatars({
  className = "",
  glyphs = ["✦", "◎", "△", "⬡", "◈"],
}: BotAvatarsProps) {
  return (
    <div className={["aui-bot-avatars", className].filter(Boolean).join(" ")}>
      {glyphs.map((g, i) => (
        <BotAvatar key={g} glyph={g} style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  );
}
