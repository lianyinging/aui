import { BubbleDivider, BubbleRoot, BubbleSystem } from "./Bubble";
import { BubbleList } from "./BubbleList";

export type {
  BubbleProps,
  BubbleSystemProps,
  BubbleDividerProps,
  BubbleListProps,
  BubbleItemType,
  BubbleListRef,
  BubbleScrollToOptions,
  BubbleAnimationOption,
  EditableBubbleOption,
  BubbleVariant,
  BubbleShape,
  BubblePlacement,
  BubbleFooterPlacement,
  BubbleStatus,
  RoleType,
  RoleConfig,
  BubbleInfo,
} from "./types";

type BubbleComponent = typeof BubbleRoot & {
  System: typeof BubbleSystem;
  Divider: typeof BubbleDivider;
  List: typeof BubbleList;
};

export const Bubble = BubbleRoot as BubbleComponent;
Bubble.System = BubbleSystem;
Bubble.Divider = BubbleDivider;
Bubble.List = BubbleList;

export { BubbleList, BubbleSystem, BubbleDivider };
