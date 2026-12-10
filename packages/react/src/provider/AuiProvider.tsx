"use client";

import {
  createContext,
  useContext,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import "../styles/tokens.css";
import "./provider.css";

export type AuiDensity = "comfortable" | "compact";

export type AuiThemeTokens = {
  accent?: string;
  accentHover?: string;
  accentSoft?: string;
  onAccent?: string;
  bg?: string;
  bgSubtle?: string;
  surface?: string;
  border?: string;
  text?: string;
  textMuted?: string;
  radius?: string;
  font?: string;
};

export type AuiProviderProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  /** Layout density for nested shells */
  density?: AuiDensity;
  /** Override CSS token values on the provider root */
  theme?: AuiThemeTokens;
};

type AuiContextValue = {
  density: AuiDensity;
  theme?: AuiThemeTokens;
};

const AuiContext = createContext<AuiContextValue>({ density: "comfortable" });

export function useAui() {
  return useContext(AuiContext);
}

function themeToStyle(theme?: AuiThemeTokens): CSSProperties | undefined {
  if (!theme) return undefined;
  const style: Record<string, string> = {};
  if (theme.accent) style["--aui-accent"] = theme.accent;
  if (theme.accentHover) style["--aui-accent-hover"] = theme.accentHover;
  if (theme.accentSoft) style["--aui-accent-soft"] = theme.accentSoft;
  if (theme.onAccent) style["--aui-on-accent"] = theme.onAccent;
  if (theme.bg) style["--aui-bg"] = theme.bg;
  if (theme.bgSubtle) style["--aui-bg-subtle"] = theme.bgSubtle;
  if (theme.surface) style["--aui-surface"] = theme.surface;
  if (theme.border) style["--aui-border"] = theme.border;
  if (theme.text) style["--aui-text"] = theme.text;
  if (theme.textMuted) style["--aui-text-muted"] = theme.textMuted;
  if (theme.textMuted) style["--aui-text-subtle"] = theme.textMuted;
  if (theme.radius) style["--aui-radius"] = theme.radius;
  if (theme.font) style["--aui-font"] = theme.font;
  return style as CSSProperties;
}

export function AuiProvider({
  children,
  density = "comfortable",
  theme,
  className = "",
  style,
  ...props
}: AuiProviderProps) {
  const value = useMemo(() => ({ density, theme }), [density, theme]);
  const themeStyle = themeToStyle(theme);

  return (
    <AuiContext.Provider value={value}>
      <div
        className={[
          "aui-provider",
          density === "compact" ? "aui-provider--compact" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        data-aui-density={density}
        style={{ ...themeStyle, ...style }}
        {...props}
      >
        {children}
      </div>
    </AuiContext.Provider>
  );
}
