import type { CSSProperties, VNodeChild } from "vue";

export type BubblePlacement = "start" | "end";
export type BubbleVariant = "filled" | "borderless" | "outlined" | "shadow";
export type BubbleShape = "default" | "round" | "corner";
export type BubbleFooterPlacement =
  | "outer-start"
  | "outer-end"
  | "inner-start"
  | "inner-end";

export type BubbleAnimationOption = {
  effect?: "typing" | "fade-in";
  step?: number | [number, number];
  interval?: number;
  keepPrefix?: boolean;
};

export type EditableBubbleOption = {
  editing?: boolean;
  okText?: string;
  cancelText?: string;
};

export type BubbleItemType = {
  key: string | number;
  role?: string;
  content?: unknown;
  loading?: boolean;
  placement?: BubblePlacement;
  variant?: BubbleVariant;
  shape?: BubbleShape;
  status?: string;
  extraInfo?: Record<string, unknown>;
  [key: string]: unknown;
};

export type RoleConfig = {
  placement?: BubblePlacement;
  variant?: BubbleVariant;
  shape?: BubbleShape;
  typing?: boolean | BubbleAnimationOption;
  header?: VNodeChild | (() => VNodeChild);
  avatar?: VNodeChild | (() => VNodeChild);
  footer?: VNodeChild | ((content: unknown) => VNodeChild);
  loadingRender?: () => VNodeChild;
};

export type RoleType = Record<string, RoleConfig>;

export type BubbleListProps = {
  class?: string;
  style?: CSSProperties;
  autoScroll?: boolean;
  items?: BubbleItemType[];
  roles?: RoleType;
};
