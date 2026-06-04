import { CopyButton } from "./CopyButton";

export function JsonBlock({ data }: { data: unknown }) {
  return (
    <div>
      <div className="mb-2 flex justify-end">
        <CopyButton data={data} />
      </div>
      <pre className="overflow-x-auto rounded-xl bg-slate-900/95 p-3 text-xs leading-5 text-slate-300 font-mono sm:p-4">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
