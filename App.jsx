import { useState } from "react";
import { Instagram, Facebook, Music2 } from "lucide-react";

export default function App() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-black text-neutral-100 selection:bg-amber-500/30">
      <header className="sticky top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-3">
            <div className="h-8 w-20 rounded-lg bg-amber-500" />
            <span className="font-bold tracking-tight">СПЕКА</span>
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-4xl font-bold mb-4">СПЕКА — теплий колір ламп і чорний звук техно</h1>
        <a href="https://ottry.com/events/speka" target="_blank" className="bg-amber-500 text-black px-4 py-2 rounded">Купити квиток</a>
      </main>
      <footer className="border-t border-white/5 py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} СПЕКА. Всі права захищені.
      </footer>
    </div>
  );
}
