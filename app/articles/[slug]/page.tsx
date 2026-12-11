import { cacheLife } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";

type Article = {
  uuid: string;
  title: string;
  slug: string;
  excerpt: string;
  resume_ai: string | null;
  content: string;
  cover_large: { url: string };
  published_at: string;
  view_number: number;
  categories: { uuid: string; name: string; slug: string }[];
};

const API = "https://api.sunukiiraay.sn/api/v1";

async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("minutes");

  const response = await fetch(`${API}/posts/${slug}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Erreur API : ${response.status}`);
  }

  const json = await response.json();
  return json.data;
}

export async function generateStaticParams() {
  const response = await fetch(`${API}/accueil`);
  const json = await response.json();
  const posts: { slug: string }[] = json.data.les_temps_forts ?? [];
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function ArticlePage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl p-6">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Retour à l&apos;accueil
      </Link>

      <p className="mt-4 text-sm text-gray-500">
        {article.categories.map((c) => c.name).join(", ")} ·{" "}
        {article.published_at.slice(0, 10)}
      </p>

      <h1 className="mt-2 text-3xl font-bold">{article.title}</h1>

      <img
        src={article.cover_large.url}
        alt={article.title}
        className="mt-6 w-full rounded-lg object-cover"
      />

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
