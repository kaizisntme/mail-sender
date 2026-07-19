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
        <span className="truncate text-sm text-zinc-300">
          {filename ?? "No file selected"}
        </span>
        <Button
          onClick={onBrowse}
          className="bg-white text-zinc-900 hover:bg-white/90"
        >
          Browse
        </Button>
      </div>
      {filename && <p className="text-sm text-zinc-300">{rows} recepient(s), {cols} field(s)</p>}
    </div>
  );
}
