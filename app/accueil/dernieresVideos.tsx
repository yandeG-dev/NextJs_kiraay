import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type Video = {
  id: string;
  title: string;
  url: string;
  published_at: string;
  thumbnail: string;
};

export default function DernieresVideos({ videos }: { videos: Video[] }) {
  return (
    <section id="videos" className="scroll-mt-20">
      <SectionTitle>Dernières vidéos</SectionTitle>
      <UneEtListe
        items={videos.map((v) => ({
          id: v.id,
          href: v.url,
          title: v.title,
          image: v.thumbnail,
          date: v.published_at.slice(0, 10),
          external: true,
          play: true,
        }))}
      />
    </section>
  );
}
