import { app, BrowserWindow } from "electron";
import path from "path";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

let win: BrowserWindow;

function createWindow() {
  win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadURL(`http://localhost:3000/`);
  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

import "./api/smtp";
import "./api/config";
import "./api/file";
import "./api/email";