import { contextBridge, ipcRenderer } from "electron";

interface Config {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
}

contextBridge.exposeInMainWorld("api", {
  verifySMTP: async (host: string, port: number, user: string, pass: string) =>
    ipcRenderer.invoke("smtp:verify", host, port, user, pass),
  loadConfig: () => ipcRenderer.invoke("config:load"),
  saveConfig: (config: Config) => ipcRenderer.invoke("config:save", config),
  chooseFile: () => ipcRenderer.invoke("file:choose"),
});

contextBridge.exposeInMainWorld("electron", {
  getVersion: async () => process.versions.electron,
});
