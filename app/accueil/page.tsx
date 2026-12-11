import { cacheLife } from "next/cache";
import Agenda from "./agenda";
import ArticleSection from "./articleSection";
import DernieresVideos from "./dernieresVideos";
import PostsParCategorie from "./postsParCategorie";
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
    <div>
      <h1>Accueil</h1>
      <TempsForts tempsForts={data.data.les_temps_forts} />
      <ArticleSection hero={data.data.hero} />
      <DernieresVideos videos={data.data.dernieres_videos} />
      <Agenda agenda={data.data.agenda} />
      <PostsParCategorie groupes={data.data.posts_par_categorie} />
    </div>
  );
}
