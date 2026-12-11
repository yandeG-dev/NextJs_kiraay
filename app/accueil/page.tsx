import { cacheLife } from "next/cache";
import Agenda from "./agenda";
import ArticleSection from "./articleSection";
import DernieresVideos from "./dernieresVideos";
import Gouvernement from "./gouvernement";
import PostsParCategorie from "./postsParCategorie";
import Shorts from "./shorts";
import TempsForts from "./tempsForts";

async function getAccueil() {
  "use cache";
  cacheLife("minutes");

  const response = await fetch("https://api.sunukiiraay.sn/api/v1/accueil");

  if (!response.ok) {
    throw new Error(`Erreur API : ${response.status}`);
  }

  return response.json();
}

export default async function Accueil() {
  const data = await getAccueil();

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-8">
      <h1 className="sr-only">Accueil</h1>
      <ArticleSection hero={data.data.hero} />
      <TempsForts tempsForts={data.data.les_temps_forts} />
      <DernieresVideos videos={data.data.dernieres_videos} />
      <Shorts shorts={data.data.shorts} />
      <Agenda agenda={data.data.agenda} />
      <PostsParCategorie groupes={data.data.posts_par_categorie} />
      <Gouvernement gouvernement={data.data.le_gouvernement} />
    </div>
  );
}
