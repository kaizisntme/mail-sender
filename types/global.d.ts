interface Window {
  electron: {
    getVersion(): Promise<string>;
  };
  api: {
    verifySMTP(_host, _port, _user, _pass): Promise<boolean>;
    loadConfig(): Promise<Config>;
    saveConfig(_config: Config): Promise<void>;
    chooseFile(): Promise<CSVData | null>;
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