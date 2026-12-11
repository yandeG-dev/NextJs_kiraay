import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type Post = {
  uuid: string;
  title: string;
  slug: string;
  published_at: string;
  cover_medium: { url: string };
};

type Groupe = {
  categorie: { uuid: string; name: string; slug: string };
  posts: Post[];
};

export default function PostsParCategorie({ groupes }: { groupes: Groupe[] }) {
  return (
    <section id="categories" className="scroll-mt-20 space-y-12">
      {groupes.map(({ categorie, posts }) => (
        <div key={categorie.uuid}>
          <SectionTitle>{categorie.name}</SectionTitle>
          <UneEtListe
            items={posts.map((p) => ({
              id: p.uuid,
              href: `/articles/${p.slug}`,
              title: p.title,
              image: p.cover_medium.url,
              date: p.published_at.slice(0, 10),
            }))}
          />
        </div>
      ))}
    </section>
  );
}
