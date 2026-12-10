import { LIBRARY_DOCS } from "@/data/docs";

export function InstallSnippet({ slug }: { slug: string }) {
  const doc = LIBRARY_DOCS[slug];
  if (!doc) return null;

  return (
    <div className="mt-8 space-y-4">
      <div className="rounded-2xl border border-ab-border bg-ab-bg-subtle p-6">
        <p className="text-sm font-medium text-ab-text">安装</p>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-ab-border bg-ab-surface p-4 font-mono text-[12.5px] leading-relaxed text-ab-text">
          <code>npm i @aui/react</code>
        </pre>
      </div>

      <div className="rounded-2xl border border-ab-border bg-ab-bg-subtle p-6">
        <p className="text-sm font-medium text-ab-text">用法 · {doc.importName}</p>
        <pre className="mt-3 overflow-x-auto rounded-xl border border-ab-border bg-ab-surface p-4 font-mono text-[12.5px] leading-relaxed text-ab-text">
          <code>{doc.code}</code>
        </pre>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ab-border">
        <div className="border-b border-ab-border bg-ab-bg-subtle px-6 py-3">
          <p className="text-sm font-medium text-ab-text">API</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-ab-border bg-ab-surface text-ab-subtle">
                <th className="px-4 py-2.5 font-medium">属性</th>
                <th className="px-4 py-2.5 font-medium">类型</th>
                <th className="px-4 py-2.5 font-medium">默认值</th>
                <th className="px-4 py-2.5 font-medium">说明</th>
              </tr>
            </thead>
            <tbody>
              {doc.props.map((prop) => (
                <tr key={prop.name} className="border-b border-ab-border last:border-b-0">
                  <td className="px-4 py-2.5 font-mono text-[12.5px] text-ab-text">
                    {prop.name}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px] text-ab-subtle">
                    {prop.type}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[12px] text-ab-subtle">
                    {prop.defaultValue ?? "—"}
                  </td>
                  <td className="px-4 py-2.5 text-ab-subtle">{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
