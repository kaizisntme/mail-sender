"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [version, setVersion] = useState<string | null>(null);
  useEffect(() => {
    window.version.app().then(setVersion);
  }, []);
  return (
    <footer className="bg-zinc-950 text-white">
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-sm">
          Mail Sender v{version} with ♥️ by{" "}
          <Link href="https://github.com/kaizisntme" target="_blank">
            Kaiz
          </Link>
        </div>
      </div>
    </footer>
  );
}
