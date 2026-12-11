import Link from "next/link";
import SectionTitle from "../components/SectionTitle";

type AgendaItem = {
  id: number;
  slug: string;
  titre: string;
  nom_categorie: string;
  date: string;
  image: string | null;
};

const MOIS = [
  "janv.", "févr.", "mars", "avr.", "mai", "juin",
  "juil.", "août", "sept.", "oct.", "nov.", "déc.",
];

export default function Agenda({ agenda }: { agenda: AgendaItem[] }) {
  return (
    <section id="agenda" className="scroll-mt-20">
      <SectionTitle>Agenda</SectionTitle>

      <ul className="divide-y divide-gray-200 border border-gray-200">
        {agenda.map((item) => {
          const [, mois, jour] = item.date.split("-");
          return (
            <li key={item.id}>
              <Link
                href={`/presidence/${item.slug}`}
                className="group flex items-center gap-4 p-4 hover:bg-gray-50"
              >
                <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center bg-green-700 text-white">
                  <span className="text-2xl font-bold leading-none">{jour}</span>
                  <span className="text-xs uppercase">
                    {MOIS[Number(mois) - 1]}
                  </span>
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase text-green-700">
                    {item.nom_categorie}
                  </span>
                  <span className="block font-semibold group-hover:underline">
                    {item.titre}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
