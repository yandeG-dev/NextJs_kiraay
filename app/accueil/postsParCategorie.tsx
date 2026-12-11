type Post = {
  uuid: string;
  title: string;
  slug: string;
  excerpt: string;
  published_at: string;
  cover_medium: { url: string };
};

type PostsParCategorieType = {
  categorie: { uuid: string; name: string; slug: string };
  posts: Post[];
};

export default function PostsParCategorie({
  groupes,
}: {
  groupes: PostsParCategorieType[];
}) {
  return (
    <section id="categories" className="scroll-mt-20">
      {groupes.map(({ categorie, posts }) => (
        <div key={categorie.uuid} className="mb-10">
          <h1 className="mb-6 text-3xl font-bold">{categorie.name}</h1>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.uuid} className="rounded-lg border p-4">
                <img
                  src={post.cover_medium.url}
                  alt={post.title}
                  className="h-48 w-full object-cover"
                />
                <span className="text-sm text-gray-500">
                  {post.published_at.slice(0, 10)}
                </span>
                <h2 className="text-lg font-semibold">{post.title}</h2>
                <p className="line-clamp-3 text-gray-600">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
