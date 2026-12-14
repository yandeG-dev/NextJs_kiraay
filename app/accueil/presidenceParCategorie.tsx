import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type Post = {
  id: number;
  slug: string;
  titre: string;
  nom_categorie: string;
  date: string;
  image: string | null;
};

type Groupe = {
  categorie: {
    id: number;
    reference: string;
    nom_categorie: string;
    section_title: string | null;
    link_title: string | null;
    article_count: number;
  };
  posts: Post[];
};

export default function PresidenceParCategorie({
  groupes,
}: {
  groupes: Groupe[];
}) {
  return (
    <section id="presidence" className="scroll-mt-20 space-y-12">
      {groupes.map(({ categorie, posts }) => (
        <div key={categorie.id}>
          <SectionTitle>
            {categorie.section_title ?? categorie.nom_categorie}
          </SectionTitle>
          <UneEtListe
            items={posts.map((p) => ({
              id: p.id,
              href: `/presidence/${p.slug}`,
              title: p.titre,
              image: p.image,
              date: p.date,
            }))}
          />
        </div>
      ))}
    </section>
  );
}
