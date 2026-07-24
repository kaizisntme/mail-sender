import { contextBridge, ipcRenderer } from "electron";

interface Config {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
}

interface CSVData {
  filename: string;
  headers: string[];
  rows: string[][];
}

interface LogData {
  status: "ok" | "bad";
  message: string;
  html: string;
}

contextBridge.exposeInMainWorld("api", {
  verifySMTP: async (host: string, port: number, user: string, pass: string) =>
    ipcRenderer.invoke("smtp:verify", host, port, user, pass),
  loadConfig: () => ipcRenderer.invoke("config:load"),
  saveConfig: (config: Config) => ipcRenderer.invoke("config:save", config),
  chooseFile: () => ipcRenderer.invoke("file:choose"),
  sendEmail: (data: CSVData, emailData: { subject: string; html: string }, config: Config) =>
    ipcRenderer.invoke("email:send", { data, emailData, config }),
  onEmailLog: (callback: ({ log, email }: { log: LogData; email: string }) => void) => {
    const listener = (
      _: Electron.IpcRendererEvent,
      { log, email }: { log: LogData; email: string },
    ) => callback({ log, email });
    ipcRenderer.on("email:log", listener);
    return () => {
      ipcRenderer.removeListener("email:log", listener);
    };
  },
});

contextBridge.exposeInMainWorld("version", {
  electron: async () => process.versions.electron,
  app: async () => ipcRenderer.invoke("version:app"),
});
