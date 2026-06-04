import { CopyButton } from "./CopyButton";

export function JsonBlock({ data }: { data: unknown }) {
  return (
    <div className="mt-2">
      <div className="mb-1 flex justify-end">
        <CopyButton data={data} />
      </div>
      <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-xs leading-5 text-green-300 font-mono">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
