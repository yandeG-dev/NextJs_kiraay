import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

type Publication = {
  id: number;
  slug: string;
  titre: string;
  content: string;
  nom_categorie: string;
  date: string;
  image: string | null;
  video_url: string | null;
  resume_ai: string | null;
};

const API = "https://api.sunukiiraay.sn/api/v1";

async function getPublication(slug: string): Promise<Publication | null> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`${API}/presidence/posts/${slug}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Erreur API : ${response.status}`);
  }

  const json = await response.json();
  return json.data;
}

export default async function PublicationPage({
  params,
}: PageProps<"/presidence/[slug]">) {
  const { slug } = await params;
  const publication = await getPublication(slug);

  if (!publication) notFound();

  return (
    <article className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Retour à l&apos;accueil
      </Link>

      <p className="mt-4 text-sm text-gray-500">
        {publication.nom_categorie} · {publication.date}
      </p>

      <h1 className="mt-2 text-3xl font-bold">{publication.titre}</h1>

      {publication.image && (
        <img
          src={publication.image}
          alt={publication.titre}
          className="mt-6 w-full rounded-lg object-cover"
        />
      )}

      {publication.resume_ai && (
        <aside className="mt-6 rounded-lg bg-gray-100 p-4">
          <h2 className="mb-2 font-semibold">Résumé</h2>
          <p className="text-gray-700">{publication.resume_ai}</p>
        </aside>
      )}

      <div
        className="mt-6 space-y-4 leading-relaxed [&_img]:h-auto! [&_img]:w-full! [&_img]:rounded-lg"
        dangerouslySetInnerHTML={{ __html: publication.content }}
      />
    </article>
  );
}
