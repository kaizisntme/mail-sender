"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Mail, XCircle } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/modern-ui/dialog";

export default function MailStatus({ logs }: { logs: Log[] }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border bg-zinc-950 text-white border-zinc-500 overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 hover:cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5" />
          <span className="font-semibold">Sending Status</span>
          <span className="rounded bg-zinc-700 px-2 py-0.5 text-xs">{logs.length}</span>
        </div>

        <ChevronDown className={`h-5 w-5 ${open ? "-rotate-90" : ""} transition-transform`} />
      </button>

      {open && (
        <div className="max-h-96 overflow-y-auto border-t border-zinc-500">
          {logs.map((log) => (
            <div key={log.id} className="border-b border-zinc-500 last:border-none">
              <Dialog>
                <DialogTrigger asChild>
                  <button
                    className={`flex w-full items-center justify-between px-4 py-3 hover:bg-zinc-800 -z-10 hover:cursor-pointer`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      {log.status === "ok" ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                      )}

                      <div className="text-left overflow-hidden">
                        <p className="truncate font-medium">{log.to}</p>
                        <p className="truncate text-sm text-muted-foreground">{log.message}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{log.time}</span>
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="bg-zinc-900 text-white min-w-3/4 border-zinc-700">
                  <DialogHeader>
                    <DialogTitle>Email Details</DialogTitle>
                    <DialogDescription>Recipient: {log.to}</DialogDescription>
                  </DialogHeader>
                  <div className="py-4 space-y-3">
                    <div>
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Recipient
                      </p>
                      <p>{log.to}</p>
                    </div>

                    <div className="flex flex-row gap-10">
                      <div>
                        <p className="text-xs font-semibold uppercase text-muted-foreground">
                          Status
                        </p>
                        <p className={`${log.status == "ok" ? "text-green-500" : "text-red-500"}`}>{log.status == "ok" ? "Success" : "Failed"}</p>
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase text-muted-foreground">
                          Message
                        </p>
                        <p className={`${log.status == "ok" ? "text-green-500" : "text-red-500"}`}>{log.message}</p>
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                        Email Content
                      </p>

                      <iframe
                        srcDoc={`<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:system-ui,sans-serif;padding:16px;margin:0;}</style></head><body>${log.html}</body></html>`}
                        className="w-full min-h-90 bg-white"
                        title="Email preview"
                        sandbox="allow-same-origin"
                      />
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
