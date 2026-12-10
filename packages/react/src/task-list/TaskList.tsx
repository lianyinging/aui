import "../styles/tokens.css";
import "./task-list.css";

export type TaskItem = {
  id?: string;
  label: string;
  status: "done" | "running" | "pending";
};

export type TaskListProps = {
  className?: string;
  title?: string;
  items?: TaskItem[];
};

const DEFAULT_ITEMS: TaskItem[] = [
  { label: "定位 jwt.verify", status: "done" },
  { label: "添加算法白名单", status: "running" },
  { label: "覆盖 none 算法攻击", status: "pending" },
];

export function TaskList({
  className = "",
  title = "待办",
  items = DEFAULT_ITEMS,
}: TaskListProps) {
  const done = items.filter((i) => i.status === "done").length;
  return (
    <div className={["aui-task-list", className].filter(Boolean).join(" ")}>
      <div className="aui-task-list__header">
        <span className="aui-task-list__title">{title}</span>
        <span className="aui-task-list__count">
          {done}/{items.length}
        </span>
      </div>
      <ul className="aui-task-list__items">
        {items.map((item) => (
          <li
            key={item.id ?? item.label}
            className={[
              "aui-task-list__item",
              item.status === "done" ? "aui-task-list__item--done" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span
              className={[
                "aui-task-list__check",
                item.status === "done" ? "aui-task-list__check--done" : "",
                item.status === "running" ? "aui-task-list__check--running" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
