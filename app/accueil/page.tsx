import { cacheLife } from "next/cache";
import Agenda from "./agenda";
import ArticleSection from "./articleSection";
import DernieresVideos from "./dernieresVideos";
import Gouvernement from "./gouvernement";
import PresidenceParCategorie from "./presidenceParCategorie";
import PostsParCategorie from "./postsParCategorie";
import Realisations from "./realisations";
import Shorts from "./shorts";
import TempsForts from "./tempsForts";
import Podcast from "./podcast";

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
    
      <ArticleSection hero={data.data.hero} />
      <TempsForts tempsForts={data.data.les_temps_forts} />
      <DernieresVideos videos={data.data.dernieres_videos} />
      <Shorts shorts={data.data.shorts} />
      <Realisations realisations={data.data.realisation} />
      <Agenda agenda={data.data.agenda} />
      <PostsParCategorie groupes={data.data.posts_par_categorie} />
      <PresidenceParCategorie groupes={data.data.presidence_par_categorie} />
      <Gouvernement gouvernement={data.data.le_gouvernement} />
      <Podcast podcasts={data.data.podcasts}/>
    </div>
  );
}
