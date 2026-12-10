import type { CSSProperties, ReactNode, UIEvent } from "react";

export type BubblePlacement = "start" | "end";
export type BubbleVariant = "filled" | "borderless" | "outlined" | "shadow";
export type BubbleShape = "default" | "round" | "corner";
export type BubbleFooterPlacement =
  | "outer-start"
  | "outer-end"
  | "inner-start"
  | "inner-end";
export type BubbleStatus =
  | "local"
  | "loading"
  | "updating"
  | "success"
  | "error"
  | "abort";

export type BubbleSemanticName =
  | "root"
  | "body"
  | "avatar"
  | "header"
  | "content"
  | "footer"
  | "extra";

export type BubbleInfo = {
  key?: string | number;
  status?: BubbleStatus;
  extraInfo?: Record<string, unknown>;
};

export type BubbleAnimationOption = {
  effect?: "typing" | "fade-in";
  step?: number | [number, number];
  interval?: number;
  keepPrefix?: boolean;
};

export type EditableBubbleOption = {
  editing?: boolean;
  okText?: ReactNode;
  cancelText?: ReactNode;
};

export type BubbleRenderInfo = BubbleInfo & {
  key?: string | number;
};

export type BubbleContentRender<T = unknown> = (
  content: T,
  info: BubbleRenderInfo,
) => ReactNode;

export type BubbleSlotRender<T = unknown> =
  | ReactNode
  | ((content: T, info: BubbleRenderInfo) => ReactNode);

export type BubbleProps<T = unknown> = {
  className?: string;
  style?: CSSProperties;
  classNames?: Partial<Record<BubbleSemanticName, string>>;
  styles?: Partial<Record<BubbleSemanticName, CSSProperties>>;
  content?: T;
  contentRender?: BubbleContentRender<T>;
  /** @deprecated use contentRender */
  messageRender?: (content: T) => ReactNode;
  avatar?: BubbleSlotRender<T>;
  header?: BubbleSlotRender<T>;
  footer?: BubbleSlotRender<T>;
  footerPlacement?: BubbleFooterPlacement;
  extra?: BubbleSlotRender<T>;
  loading?: boolean;
  loadingRender?: () => ReactNode;
  placement?: BubblePlacement;
  shape?: BubbleShape;
  variant?: BubbleVariant;
  streaming?: boolean;
  typing?: boolean | BubbleAnimationOption;
  editable?: boolean | EditableBubbleOption;
  info?: BubbleInfo;
  onTyping?: (rendererContent: string, currentContent: string) => void;
  onTypingComplete?: (content?: string) => void;
  onEditConfirm?: (content: string) => void;
  onEditCancel?: () => void;
};

export type BubbleSystemProps = {
  className?: string;
  style?: CSSProperties;
  content?: ReactNode;
  variant?: BubbleVariant;
  shape?: BubbleShape;
  classNames?: Partial<Record<"root" | "body" | "content", string>>;
  styles?: Partial<Record<"root" | "body" | "content", CSSProperties>>;
};

export type BubbleDividerProps = {
  className?: string;
  style?: CSSProperties;
  content?: ReactNode;
  type?: "solid" | "dashed" | "dotted" | "plain";
  classNames?: Partial<Record<"root" | "body" | "content", string>>;
  styles?: Partial<Record<"root" | "body" | "content", CSSProperties>>;
};

export type BubbleItemType = BubbleProps & {
  key: string | number;
  role?: string;
  status?: BubbleStatus;
  extraInfo?: Record<string, unknown>;
};

export type RoleConfig = Omit<BubbleProps, "content" | "info"> & {
  typing?:
    | boolean
    | BubbleAnimationOption
    | ((
        content: unknown,
        info: BubbleInfo,
      ) => boolean | BubbleAnimationOption | false);
};

export type RoleType =
  | Record<string, RoleConfig>
  | ((bubble: BubbleItemType, index: number) => RoleConfig);

export type BubbleListProps = {
  className?: string;
  style?: CSSProperties;
  autoScroll?: boolean;
  items?: BubbleItemType[];
  roles?: RoleType;
  role?: RoleType;
  classNames?: Partial<
    Record<
      | BubbleSemanticName
      | "scroll"
      | "bubble"
      | "system"
      | "divider",
      string
    >
  >;
  styles?: Partial<
    Record<
      | BubbleSemanticName
      | "scroll"
      | "bubble"
      | "system"
      | "divider",
      CSSProperties
    >
  >;
  onScroll?: (e: UIEvent<HTMLDivElement>) => void;
};

export type BubbleScrollToOptions = {
  key?: string | number;
  top?: number | "bottom" | "top";
  offset?: number;
  behavior?: ScrollBehavior;
  block?: ScrollLogicalPosition;
};

export type BubbleListRef = {
  nativeElement: HTMLDivElement | null;
  scrollBoxNativeElement: HTMLDivElement | null;
  scrollTo: (options: BubbleScrollToOptions) => void;
};
