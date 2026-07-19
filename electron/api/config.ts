import { ipcMain, app } from "electron";
import path from "path";
import fs from "fs/promises";

const CONFIG_PATH = path.join(app.getPath("userData"), "config.json");

ipcMain.handle("config:load", async () => {
  try {
    const data = await fs.readFile(CONFIG_PATH, "utf8");
    return JSON.parse(data);
  } catch(e) {
    if(e) e = e;
    return {
      host: "smtp.gmail.com",
      port: 587,
      user: "",
      password: "",
      from: "",
    };
  }
});

ipcMain.handle("config:save", async (_event, config) => {
  await fs.writeFile(CONFIG_PATH, JSON.stringify(config, null, 2), "utf8");
});