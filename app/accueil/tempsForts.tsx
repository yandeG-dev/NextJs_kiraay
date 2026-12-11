type TempsFort = {
  uuid: string;
  title: string;
  slug: string;
  excerpt: string;
  resume_ai: string | null;
  published_at: string;
  cover_medium: { path: string; url: string };
  categories: { uuid: string; name: string; slug: string }[];
};

export default function TempsForts({ tempsForts }: { tempsForts: TempsFort[] }) {
  return (
    <section id="temps-forts" className="temps-forts scroll-mt-20">
      <h1>Temps Forts</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tempsForts.map((item) => (
          <article key={item.uuid} className="rounded-lg border p-4">
            <img
              src={item.cover_medium.url}
              alt={item.title}
              className="h-48 w-full object-cover"
            />
            <span className="text-sm text-gray-500">
              {item.categories.map((c) => c.name).join(", ")} ·{" "}
              {item.published_at.slice(0, 10)}
            </span>
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="text-gray-600">{item.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
