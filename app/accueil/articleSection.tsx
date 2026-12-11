import UneEtListe from "../components/UneEtListe";

type Article = {
  id: number;
  slug: string;
  titre: string;
  nom_categorie: string;
  date: string;
  image: string | null;
};

export default function ArticleSection({ hero }: { hero: Article[] }) {
  return (
    <section id="articles" className="scroll-mt-20">
      <UneEtListe
        items={hero.map((a) => ({
          id: a.id,
          href: `/presidence/${a.slug}`,
          title: a.titre,
          image: a.image,
          category: a.nom_categorie,
          date: a.date,
        }))}
      />
    </section>
  );
}
