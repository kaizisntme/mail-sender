interface Window {
  version: {
    electron(): Promise<string>;
    app(): Promise<string>;
  };
  api: {
    verifySMTP(_host, _port, _user, _pass): Promise<boolean>;
    loadConfig(): Promise<Config>;
    saveConfig(_config: Config): Promise<void>;
    chooseFile(): Promise<CSVData | null>;
    sendEmail(_data, _emailData, _config): Promise<{ status: string; message: string }[]>;
    onEmailLog(callback: ({ log, email }: { log: LogData; email: string }) => void): () => void;
  };
}

interface CSVData {
  filename: string;
  headers: string[];
  rows: string[][];
}

interface Config {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
}

interface LogData {
  status: "ok" | "bad";
  message: string;
  html: string;
}

interface Log extends LogData {
  id: string;
  to: string;
  time: string;
};
