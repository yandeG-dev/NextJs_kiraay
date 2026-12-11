import Link from "next/link";

export type UneItem = {
  id: string | number;
  href: string;
  title: string;
  image?: string | null;
  category?: string;
  date?: string;
  /** Lien externe (ouvre dans un nouvel onglet), ex. YouTube */
  external?: boolean;
  /** Affiche une icône lecture sur l'image */
  play?: boolean;
};

function Lien({
  item,
  className,
  children,
}: {
  item: UneItem;
  className: string;
  children: React.ReactNode;
}) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

function IconePlay({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-green-700/90 text-white ${
        small ? "h-8 w-8 text-xs" : "h-16 w-16 text-2xl"
      }`}
    >
      ▶
    </span>
  );
}

export default function UneEtListe({ items }: { items: UneItem[] }) {
  const [une, ...autres] = items;

  if (!une) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* La une */}
      <Lien
        item={une}
        className="group relative block overflow-hidden bg-gray-900 lg:col-span-2"
      >
        {une.image && (
          <img
            src={une.image}
            alt={une.title}
            className="h-80 w-full object-cover transition duration-300 group-hover:scale-105 lg:h-[28rem]"
          />
        )}
        {une.play && <IconePlay />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute bottom-0 p-6 text-white">
          {une.category && (
            <span className="inline-block bg-green-700 px-2 py-1 text-xs font-bold uppercase">
              {une.category}
            </span>
          )}
          <h3 className="mt-3 text-2xl font-bold leading-tight lg:text-3xl">
            {une.title}
          </h3>
          {une.date && <p className="mt-2 text-sm text-gray-300">{une.date}</p>}
        </div>
      </Lien>

      {/* Autres éléments */}
      <ul className="flex flex-col divide-y divide-gray-200">
        {autres.map((item) => (
          <li key={item.id} className="py-3 first:pt-0">
            <Lien item={item} className="group flex gap-3">
              {item.image && (
                <span className="relative block h-20 w-28 shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  {item.play && <IconePlay small />}
                </span>
              )}
              <span>
                {item.category && (
                  <span className="block text-xs font-bold uppercase text-green-700">
                    {item.category}
                  </span>
                )}
                <span className="block text-sm font-semibold leading-snug group-hover:underline">
                  {item.title}
                </span>
                {item.date && (
                  <span className="mt-1 block text-xs text-gray-500">
                    {item.date}
                  </span>
                )}
              </span>
            </Lien>
          </li>
        ))}
      </ul>
    </div>
  );
}
