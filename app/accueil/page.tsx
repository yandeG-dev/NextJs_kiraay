export default async function Accueil() {
  const response = await fetch("https://api.sunukiiraay.sn/api/v1/accueil");

  if (!response.ok) {
    throw new Error(`Erreur API : ${response.status}`);
  }

  const data = await response.json();

  return (
    <div>
      <h1>Accueil</h1>
      <pre>{JSON.stringify(data, null,2)}</pre>
    </div>
  );
}