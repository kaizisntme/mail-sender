import { ipcMain } from "electron";
import handlebars from "handlebars";
import nodemailer from "nodemailer";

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

function csvToJSON(csv: CSVData) {
  const data: Record<string, string>[] = [];
  for (const row of csv.rows) {
    const obj: Record<string, string> = {};
    for (let i = 0; i < row.length; i++) obj[csv.headers[i]] = row[i];
    data.push(obj);
  }
  return data;
}

async function sendEmail(
  from: string,
  to: string,
  subject: string,
  html: string,
  transporter: nodemailer.Transporter,
): Promise<LogData> {
  try {
    await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });
    return {
      status: "ok",
      message: `Sent`,
      html,
    };
  } catch (e) {
    console.error(e);
    return {
      status: "bad",
      message: e instanceof Error ? e.message : String(e),
      html,
    };
  }
}

ipcMain.handle(
  "email:send",
  async (
    event,
    {
      data,
      emailData,
      config,
    }: { data: CSVData; emailData: { subject: string; html: string }; config: Config },
  ) => {
    const from = config.from;
    const rows = csvToJSON(data);
    const subject = emailData.subject;
    const template = handlebars.compile(emailData.html);
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: Number(config.port),
      secure: Number(config.port) == 465,
      auth: {
        user: config.user,
        pass: config.password,
      },
    });
    const logs: { status: string; message: string }[] = [];
    for (const row of rows) {
      const email = row.email;
      if (!email) continue;
      const html = template(row);
      const log = await sendEmail(from, email, subject, html, transporter);
      event.sender.send("email:log", { email, log });
    }
    return logs;
  },
);
