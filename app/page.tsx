import Editor from "@/components/Editor";
import FileSelector from "@/components/FileSelector";
import Footer from "@/components/Footer";
import SMTPConfig from "@/components/SMTPConfig";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-white">
      <div className="m-auto p-5 grid grid-cols-[1.5fr_auto_3fr] h-full">
        <div>
          <SMTPConfig />
        </div>
        <div className="w-px bg-border mx-6"></div>
        <div>
          <FileSelector />
          <Editor />
        </div>
      </div>
      <div className="flex-1"></div>
      <Footer />
    </div>
  );
}
