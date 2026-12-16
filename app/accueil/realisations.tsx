import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type Realisation = {
  uuid: string;
  title: string;
  slug: string;
  published_at: string;
  cover_medium: { url: string };
};

export default function Realisations({
  realisations,
}: {
  realisations: Realisation[];
}) {
  return (
    <section id="realisations" className="scroll-mt-20">
      <SectionTitle>Réalisations</SectionTitle>
      <UneEtListe
        items={realisations.map((r) => ({
          id: r.uuid,
          href: `/articles/${r.slug}`,
          title: r.title,
          image: r.cover_medium.url,
          date: r.published_at.slice(0, 10),
        }))}
      />
    </section>
  );
}
