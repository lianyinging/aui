import type { VNodeChild } from "vue";

export type MessageAction = {
  id: string;
  label: string;
  icon?: VNodeChild;
};

export type MessageActionsMetaItem = {
  key?: string;
  label: VNodeChild;
  href?: string;
  onClick?: () => void;
};
