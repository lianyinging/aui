export type TaskItem = {
  id?: string;
  label: string;
  status: "done" | "running" | "pending";
};
