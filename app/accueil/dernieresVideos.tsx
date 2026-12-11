type Video = {
  id: string;
  title: string;
  desc: string;
  url: string;
  published_at: string;
  thumbnail: string;
};

export default function DernieresVideos({ videos }: { videos: Video[] }) {
  return (
    <section id="videos" className="dernieres-videos scroll-mt-20">
      <h1 className="mb-6 text-3xl font-bold">Dernières vidéos</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <article key={video.id} className="rounded-lg border p-4">
            <a href={video.url} target="_blank" rel="noopener noreferrer">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="aspect-video w-full object-cover"
              />
            </a>
            <span className="text-sm text-gray-500">
              {video.published_at.slice(0, 10)}
            </span>
            <h2 className="text-lg font-semibold">{video.title}</h2>
            <p className="line-clamp-3 text-gray-600">{video.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
