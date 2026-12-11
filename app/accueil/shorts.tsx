import SectionTitle from "../components/SectionTitle";

type Short = {
  id: string;
  title: string;
  url: string;
  published_at: string;
  thumbnail: string;
};

export default function Shorts({ shorts }: { shorts: Short[] }) {
  return (
    <section id="shorts" className="scroll-mt-20">
      <SectionTitle>Shorts</SectionTitle>

      <ul className="flex snap-x gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
        {shorts.map((short) => (
          <li key={short.id} className="w-40 shrink-0 snap-start lg:w-auto">
            <a
              href={short.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[9/16] overflow-hidden bg-gray-900"
            >
              <img
                src={short.thumbnail}
                alt={short.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-green-700/90 text-sm text-white">
                ▶
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <span className="absolute bottom-0 p-3 text-sm font-semibold leading-snug text-white">
                {short.title}
                <span className="mt-1 block text-xs font-normal text-gray-300">
                  {short.published_at.slice(0, 10)}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
