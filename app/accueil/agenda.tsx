type AgendaItem = {
  id: number;
  slug: string;
  titre: string;
  nom_categorie: string;
  date: string;
  image: string | null;
};

export default function Agenda({ agenda }: { agenda: AgendaItem[] }) {
  return (
    <section id="agenda" className="agenda scroll-mt-20">
      <h1 className="mb-6 text-3xl font-bold">Agenda</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agenda.map((item) => (
          <article key={item.id} className="rounded-lg border p-4">
            {item.image && (
              <img
                src={item.image}
                alt={item.titre}
                className="h-48 w-full object-cover"
              />
            )}
            <span className="text-sm text-gray-500">
              {item.nom_categorie} · {item.date}
            </span>
            <h2 className="text-lg font-semibold">{item.titre}</h2>
          </article>
        ))}
      </div>
    </section>
  );
}
