import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type TempsFort = {
  uuid: string;
  title: string;
  slug: string;
  published_at: string;
  cover_medium: { url: string };
  categories: { uuid: string; name: string; slug: string }[];
};

export default function TempsForts({ tempsForts }: { tempsForts: TempsFort[] }) {
  return (
    <section id="temps-forts" className="scroll-mt-20">
      <SectionTitle>Temps forts</SectionTitle>
      <UneEtListe
        items={tempsForts.map((t) => ({
          id: t.uuid,
          href: `/articles/${t.slug}`,
          title: t.title,
          image: t.cover_medium.url,
          category: t.categories[0]?.name,
          date: t.published_at.slice(0, 10),
        }))}
      />
    </section>
  );
}
