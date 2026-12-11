import ArticleSection from "./articleSection";
import TempsForts from "./tempsForts";
export default async function Accueil() {
  const response = await fetch("https://api.sunukiiraay.sn/api/v1/accueil");

  if (!response.ok) {
    throw new Error(`Erreur API : ${response.status}`);
  }

  const data = await response.json();

  return (
    <div>
      
       <TempsForts tempsForts={data.data.les_temps_forts} />
<ArticleSection hero={data.data.hero} />
    </div>
  );
}