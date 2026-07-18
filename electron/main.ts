import { app, BrowserWindow } from "electron";
import path from "path";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

let win: BrowserWindow;

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    }
  });
  win.loadURL(`http://localhost:3000/`);
}

app.whenReady().then(createWindow);