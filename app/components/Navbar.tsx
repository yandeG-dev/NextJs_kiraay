import Image from "next/image";

const liens = [
  { href: "#temps-forts", label: "Temps forts" },
  { href: "#articles", label: "Articles" },
  { href: "#videos", label: "Vidéos" },
  { href: "#shorts", label: "Shorts" },
  { href: "#agenda", label: "Agenda" },
  { href: "#categories", label: "Catégories" },
  { href: "#gouvernement", label: "Gouvernement" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <a href="/">
          <Image
            src="/sunu-kiiraay-logo.png"
            alt="Sunu Kiiraay"
            width={140}
            height={40}
            className="h-10 w-auto"
            preload
          />
        </a>
        <ul className="flex gap-6 text-sm font-medium">
          {liens.map((lien) => (
            <li key={lien.href}>
              <a href={lien.href} className="hover:text-blue-600">
                {lien.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
