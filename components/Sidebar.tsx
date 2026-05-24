import Link from "next/link";

const links = [
  { href: "/", label: "Главная" },
  { href: "/discover", label: "Открыть" },
  { href: "/artists", label: "Артисты" },
  { href: "/library", label: "Библиотека" },
  { href: "/upload", label: "Загрузить" },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-60 p-6 glass border-r border-white/5 sticky top-0 h-screen">
      <Link href="/" className="text-2xl font-bold gradient-text mb-10 tracking-tight">
        Resonance
      </Link>
      <nav className="flex flex-col gap-1">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto text-xs text-muted">
        v0.1 · MVP
      </div>
    </aside>
  );
}
