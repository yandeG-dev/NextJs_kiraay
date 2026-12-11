export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl animate-pulse p-6">
      <div className="h-4 w-40 rounded bg-gray-200" />
      <div className="mt-6 h-8 w-3/4 rounded bg-gray-200" />
      <div className="mt-6 h-64 w-full rounded bg-gray-200" />
      <div className="mt-6 h-4 w-full rounded bg-gray-200" />
      <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />
    </div>
  );
}
