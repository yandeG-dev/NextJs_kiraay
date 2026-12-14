import SectionTitle from "../components/SectionTitle";
import UneEtListe from "../components/UneEtListe";

type Podcast ={

uuid: string,
title:string,
lieu:string,
podcast_date:string,
podcast: { path: string; url: string };
}

export default function Podcast({podcasts}: {podcasts: Podcast[];}) {
     return (
       <section id="podcasts" className="scroll-mt-20">
         <SectionTitle>Podcasts</SectionTitle>
            <ul className="divide-y divide-gray-200 border border-gray-200">
        {podcasts.map((p) => (
          <li key={p.uuid} className="p-4">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="mb-2 text-sm text-gray-500">
              {p.lieu} · {p.podcast_date}
            </p>
            <audio controls preload="none" src={p.podcast.url} className="w-full" />
          </li>
        ))}
      </ul>
       </section>
     )};