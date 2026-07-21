"use client";

import Workspace from "@/components/Workspace";
import FileSelector from "@/components/FileSelector";
import Footer from "@/components/Footer";
import SMTPConfig from "@/components/SMTPConfig";
import { useState } from "react";

export default function Home() {
  const [data, setData] = useState<CSVData | null>(null);

  async function chooseFile() {
    const chose = await window.api.chooseFile();
    if (!chose) return;
    setData(chose);
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white">
      <div className="m-auto p-5 grid grid-cols-[1.5fr_auto_3fr] h-full">
        <div className="flex flex-col gap-4">
          <SMTPConfig />
          <FileSelector
            filename={data?.filename}
            rows={data?.rows.length ?? 0}
            cols={data?.headers.length ?? 0}
            onBrowse={chooseFile}
          />
        </div>
        <div className="w-px bg-border mx-6"></div>
        <div className="flex flex-col gap-4">
          <Workspace data={data} />
        </div>
      </div>
      <div className="flex-1"></div>
      <Footer />
    </div>
  );
}
