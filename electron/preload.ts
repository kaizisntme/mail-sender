import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("electron", {
  getVersion: async () => process.versions.electron,
});
