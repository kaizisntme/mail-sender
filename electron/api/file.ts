import { ipcMain, dialog } from "electron";
import * as XLSX from "xlsx";
import fs from "fs";

function parseXLSX(filepath: string) {
  const workbook = XLSX.readFile(filepath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as string[][];
  return rows;
}

ipcMain.handle("file:choose", async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    filters: [
      {
        name: "Spreadsheet",
        extensions: ["csv", "xlsx", "xls"],
      },
    ],
    properties: ["openFile"],
  });
  if (canceled) return null;
  const path = filePaths[0];
  let rows: string[][];
  if (!path.endsWith(".csv")) rows = parseXLSX(path);
  else
    rows = fs
      .readFileSync(path, "utf8")
      .split("\n")
      .map((row) => row.split(","));
  return {
    filename: path.split("/").pop()!,
    headers: rows[0],
    rows: rows.slice(1),
  };
});
