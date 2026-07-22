import { useState, useRef, useCallback, useEffect } from "react";
import { Wand2, Plus } from "lucide-react";
import { Badge } from "@/components/modern-ui/badge";
import { cn } from "@/lib/utils";

interface Suggestion {
  field: string;
  index: number;
  replaceFrom: number;
}

function renderTemplate(template: string, data: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] ?? `{{${key}}}`);
}

export default function Editor({
  value,
  subject,
  onSubjectChange,
  onChange,
  fields,
  previewData,
  mode,
}: {
  value: string;
  subject: string;
  onSubjectChange: (_value: string) => void;
  onChange: (_value: string) => void;
  fields: string[];
  previewData?: Record<string, string>;
  mode: "edit" | "preview";
}) {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [suggestionPos, setSuggestionPos] = useState({ top: 0, left: 0 });
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const insertField = useCallback(
    (field: string, replaceFrom?: number) => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      const start = replaceFrom ?? textarea.selectionStart;
      const end = textarea.selectionEnd;
      const before = value.substring(0, start);
      const after = value.substring(end);
      const patternStart = replaceFrom !== undefined ? replaceFrom : start;
      const newValue = value.substring(0, patternStart) + `{{${field}}}` + after;
      onChange(newValue);
      setSuggestion(null);
      requestAnimationFrame(() => {
        if (!textarea) return;
        const cursor = patternStart + field.length + 4;
        textarea.setSelectionRange(cursor, cursor);
        textarea.focus();
      });
      void before;
    },
    [value, onChange],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!suggestion) return;
    if (e.key === "Escape") {
      setSuggestion(null);
      e.preventDefault();
    }
    if (e.key === "Tab" || e.key === "Enter") {
      insertField(suggestion.field, suggestion.replaceFrom);
      e.preventDefault();
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const idx = suggestion.index;
      const nextIndex =
        e.key === "ArrowDown"
          ? (idx + 1) % fields.length
          : (idx - 1 + fields.length) % fields.length;
      setSuggestion({
        field: fields[nextIndex],
        index: nextIndex,
        replaceFrom: suggestion.replaceFrom,
      });
      e.preventDefault();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    const cur = e.target.selectionStart;
    setCursor(cur);
    const textBefore = newValue.substring(0, cur);
    const match = textBefore.match(/\{\{(\w*)$/);
    if (match && fields.length > 0) {
      const typed = match[1].toLowerCase();
      const matchingFields = fields.filter((f) => f.toLowerCase().includes(typed));
      if (matchingFields.length > 0) {
        const patternStart = cur - match[0].length;
        const ta = textareaRef.current;
        if (ta) {
          const lineHeight = 20;
          const lines = newValue.substring(0, patternStart).split("\n");
          const lineNum = lines.length;
          const top = lineNum * lineHeight + 4;
          const col = (lines[lines.length - 1] ?? "").length;
          setSuggestionPos({ top, left: Math.min(col * 7.5, 300) });
          setSuggestion({ field: matchingFields[0], index: 0, replaceFrom: patternStart });
        }
      } else setSuggestion(null);
    } else setSuggestion(null);
  };

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSubjectChange(e.target.value);
  };

  const matchingFields = suggestion
    ? fields.filter((f) => {
        const textBefore = value.substring(0, cursor);
        const match = textBefore.match(/\{\{(\w*)$/);
        return match ? f.toLowerCase().includes(match[1].toLowerCase()) : false;
      })
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node))
        setSuggestion(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const previewHtml = previewData ? renderTemplate(value, previewData) : value;

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="flex items-center gap-2 flex-wrap">
        {fields.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-white/70 flex items-center gap-1">
              <Wand2 size={12} />
              Insert:
            </span>
            {fields.slice(0, 6).map((field) => (
              <button
                key={field}
                type="button"
                onClick={() => {
                  const ta = textareaRef.current;
                  if (ta && mode === "edit") {
                    const pos = ta.selectionStart;
                    const before = value.substring(0, pos);
                    const after = value.substring(ta.selectionEnd);
                    onChange(before + `{{${field}}}` + after);
                    requestAnimationFrame(() => {
                      const cursor = pos + field.length + 4;
                      ta.setSelectionRange(cursor, cursor);
                      ta.focus();
                    });
                  }
                }}
                className="inline-flex items-center gap-0.5 rounded border border-zinc-700 bg-zinc-800 px-1.5 py-0.5 text-xs font-mono text-white hover:bg-zinc-900 hover:cursor-pointer transition-colors"
              >
                <Plus size={10} />
                {field}
              </button>
            ))}
            {fields.length > 6 && (
              <span className="text-xs text-white/70">+{fields.length - 6} more</span>
            )}
          </div>
        )}
      </div>

      {/* Editor */}
      <div ref={containerRef} className="relative">
        {mode === "edit" ? (
          <div>
            <div className="flex flex-col gap-4">
              <input
                ref={inputRef}
                value={subject}
                onChange={handleSubjectChange}
                className={cn(
                  "w-full resize-y rounded-md border border-zinc-500 bg-zinc-900 px-3 py-3",
                  "font-mono text-sm leading-relaxed outline-none",
                  "text-white placeholder:text-white/60",
                )}
                placeholder={`Subject line...`}
              />
              <textarea
                ref={textareaRef}
                value={value}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                className={cn(
                  "w-full min-h-90 resize-y rounded-md border border-zinc-500 bg-zinc-900 px-3 py-3",
                  "font-mono text-sm leading-relaxed outline-none",
                  "text-white placeholder:text-white/60",
                )}
                placeholder={`<h1>Hello {{name}},</h1>\n<p>Thank you for applying!</p>\n\nType {{ to see field suggestions...`}
              />
            </div>

            {/* Suggestion dropdown */}
            {suggestion && matchingFields.length > 0 && (
              <div
                className="absolute z-50 min-w-40 overflow-hidden rounded-md border border-zinc-500 bg-popover shadow-lg"
                style={{
                  top: `${suggestionPos.top + 85}px`,
                  left: `${suggestionPos.left}px`,
                }}
              >
                <div className="px-2 py-1.5 text-xs font-medium bg-zinc-900 text-white/70 border-zinc-500 border-b">
                  CSV Fields — Tab to insert
                </div>
                {matchingFields.map((field, i) => (
                  <button
                    key={field}
                    type="button"
                    className={cn(
                      "flex w-full items-center gap-2 px-3 py-1.5 text-sm text-left text-white/70 bg-zinc-800 hover:bg-zinc-800/90 hover:cursor-pointer transition-colors",
                      (suggestion !== null ? i === suggestion.index : i === 0) && "bg-zinc-800/90",
                    )}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      insertField(field, suggestion.replaceFrom);
                    }}
                  >
                    <span className="font-mono text-white/70 text-xs bg-zinc-900 rounded px-1">
                      {`{{`}
                    </span>
                    <span className="font-medium">{field}</span>
                    <span className="font-mono text-white/70 text-xs bg-zinc-900 rounded px-1">
                      {`}}`}
                    </span>
                    {(suggestion !== null ? i === suggestion.index : i === 0) && (
                      <Badge className="ml-auto text-xs py-2 px-2 h-4">Tab</Badge>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="relative rounded-md border border-zinc-500 overflow-hidden min-h-90">
            {value ? (
              <iframe
                srcDoc={`<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;}</style></head><body>${previewHtml}</body></html>`}
                className="w-full min-h-90 bg-white"
                title="Email preview"
                sandbox="allow-same-origin"
              />
            ) : (
              <div className="flex h-90 items-center justify-center text-muted-foreground text-sm">
                Write your email HTML to see a preview
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hint */}
      {mode === "edit" && (
        <p className="text-xs text-muted-foreground">
          Use{" "}
          <code className="rounded bg-zinc-800 text-white/70 px-1 py-0.5 font-mono">
            {"{{fieldName}}"}
          </code>{" "}
          to insert personalized fields from your CSV. Type{" "}
          <code className="rounded bg-zinc-800 text-white/70 px-1 py-0.5 font-mono">{"{{"}</code> to
          get autocomplete suggestions.
        </p>
      )}
    </div>
  );
}
