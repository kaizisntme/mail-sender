interface Window {
  electron: {
    getVersion(): Promise<string>;
  };
}