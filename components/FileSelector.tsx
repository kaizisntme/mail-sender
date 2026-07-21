import { Button } from "./modern-ui/button";

export default function FileSelector({ filename, rows, cols, onBrowse }: {
  filename?: string,
  rows: number,
  cols: number,
  onBrowse(): void
}) {
  return (
    <div className="space-y-2">
      <label className="text-md font-medium">Select data file</label>
      <div className="flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2">
        <div className="flex flex-col gap-1">
          <span className="truncate text-sm text-zinc-300">{filename ?? "No file selected"}</span>
          <span className="truncate text-sm text-zinc-500">
            {rows} recipient{rows === 1 ? "" : "s"}, {cols} field{cols === 1 ? "" : "s"}
          </span>
        </div>
        <Button onClick={onBrowse} className="bg-white text-zinc-900 hover:bg-white/90">
          Browse
        </Button>
      </div>
    </div>
  );
}
