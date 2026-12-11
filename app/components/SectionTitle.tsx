export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 border-b-2 border-gray-200 pb-2 text-2xl font-bold uppercase tracking-wide">
      <span className="inline-block h-6 w-1.5 bg-green-700" />
      {children}
    </h2>
  );
}
