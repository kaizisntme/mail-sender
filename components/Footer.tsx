import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white">
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-sm">
          Mail Sender with ♥️ by{" "}
          <Link href="https://github.com/kaizisntme" target="_blank">Kaiz</Link>
        </div>
      </div>
    </footer>
  );
}
