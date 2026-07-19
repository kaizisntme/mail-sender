import nodemailer from "nodemailer";
import { ipcMain } from "electron";

async function verifySMTP(
  host: string,
  port: number,
  user: string,
  pass: string,
) {
  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port == 465,
      auth: {
        user,
        pass,
      },
    });
    await transporter.verify();
    return true;
  } catch (e) {
    return e ? false : false;
  }
}

ipcMain.handle("smtp:verify", (_event, host, port, user, pass) => {
  return verifySMTP(host, port, user, pass);
});
