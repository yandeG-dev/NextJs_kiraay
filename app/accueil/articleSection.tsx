type Article = {
  id: number;
  titre: string;
  nom_categorie: string;
  date: string;
  image: string;
};

export default function ArticleSection({ hero }: { hero: Article[] }) {
  return (
    <section id="articles" className="hero scroll-mt-20">
      <h1>Decouvrez les articles de Kiiraay</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hero.map((item) => (
          <article key={item.id} className="rounded-lg border p-4">
            <img
              src={item.image}
              alt={item.titre}
              className="h-48 w-full object-cover"
            />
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
