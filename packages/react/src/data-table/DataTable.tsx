import "../styles/tokens.css";
import "./data-table.css";

export type DataTableProps = {
  className?: string;
  columns?: string[];
  rows?: (string | number)[][];
};

const DEFAULT_COLUMNS = ["模型", "延迟", "成本"];
const DEFAULT_ROWS = [
  ["Flash", "180ms", "$"],
  ["Pro", "920ms", "$$"],
  ["Ultra", "2.1s", "$$$"],
];

export function DataTable({
  className = "",
  columns = DEFAULT_COLUMNS,
  rows = DEFAULT_ROWS,
}: DataTableProps) {
  return (
    <div className={["aui-data-table", className].filter(Boolean).join(" ")}>
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
