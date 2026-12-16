import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

type Article = {
  title: string;
  categories: string;
  date: string;
  image: string | null;
  resume_ai: string | null;
  content: string;
};

const API = "https://api.sunukiiraay.sn/api/v1";

async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("minutes");

  // 1. Source « posts »
  const response = await fetch(`${API}/posts/${slug}`);
  if (response.ok) {
    const { data } = await response.json();
    return {
      title: data.title,
      categories: (data.categories ?? []).map((c: { name: string }) => c.name).join(", "),
      date: data.published_at.slice(0, 10),
      image: data.cover_large?.url ?? null,
      resume_ai: data.resume_ai,
      content: data.content,
    };
  }
  if (response.status !== 404) {
    throw new Error(`Erreur API : ${response.status}`);
  }


  const fallback = await fetch(`${API}/presidence/posts/${slug}`);
  if (fallback.status === 404) return null;
  if (!fallback.ok) {
    throw new Error(`Erreur API : ${fallback.status}`);
  }

  const { data } = await fallback.json();
  return {
    title: data.titre,
    categories: data.nom_categorie,
    date: data.date,
    image: data.image,
    resume_ai: data.resume_ai,
    content: data.content,
  };
}

export default async function ArticlePage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        Retour à l&apos;accueil
      </Link>

      <p className="mt-4 text-sm text-gray-500">
        {article.categories} {article.date}
      </p>

      <h1 className="mt-2 text-3xl font-bold">{article.title}</h1>

      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="mt-6 w-full rounded-lg object-cover"
        />
      )}

      {article.resume_ai && (
        <aside className="mt-6 rounded-lg bg-gray-100 p-4">
          <h2 className="mb-2 font-semibold">Résumé</h2>
          <p className="text-gray-700">{article.resume_ai}</p>
        </aside>
      )}

      <div
        className="mt-6 space-y-4 leading-relaxed [&_img]:h-auto! [&_img]:w-full! [&_img]:rounded-lg"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </article>
  );
}
