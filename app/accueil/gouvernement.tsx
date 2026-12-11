import SectionTitle from "../components/SectionTitle";

type Membre = {
  id: number;
  name: string;
  slug: string;
  role: string;
  photo: { uuid: string; url: string } | null;
};

type GouvernementData = {
  prime_minister: Membre;
  ministers: Membre[];
};

export default function Gouvernement({
  gouvernement,
}: {
  gouvernement: GouvernementData;
}) {
  const { prime_minister: pm, ministers } = gouvernement;

  return (
    <section id="gouvernement" className="scroll-mt-20">
      <SectionTitle>Le gouvernement</SectionTitle>

      {/* Premier ministre */}
      <div className="mb-8 flex items-center gap-6 border border-gray-200 bg-gray-50 p-6">
        {pm.photo && (
          <img
            src={pm.photo.url}
            alt={pm.name}
            className="h-32 w-32 shrink-0 rounded-full border-4 border-green-700 object-cover object-top"
          />
        )}
        <div>
          <span className="text-xs font-bold uppercase text-green-700">
            {pm.role}
          </span>
          <h3 className="text-2xl font-bold">{pm.name}</h3>
        </div>
      </div>

      {/* Ministres */}
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {ministers.map((m) => (
          <li key={m.id} className="text-center">
            <div className="aspect-[3/4] overflow-hidden bg-gray-200">
              {m.photo && (
                <img
                  src={m.photo.url}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>
            <h3 className="mt-2 text-sm font-semibold leading-snug">{m.name}</h3>
            <p className="text-xs text-gray-600">{m.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
