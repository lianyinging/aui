import BubbleRoot from "./Bubble.vue";
import BubbleSystem from "./BubbleSystem.vue";
import BubbleDivider from "./BubbleDivider.vue";
import BubbleList from "./BubbleList.vue";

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
export type {
  BubbleItemType,
  BubbleAnimationOption,
  BubbleVariant,
  BubbleShape,
  BubblePlacement,
  BubbleFooterPlacement,
  RoleType,
  RoleConfig,
  EditableBubbleOption,
} from "./types";
