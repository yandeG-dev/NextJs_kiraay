export default async function Footer() {
  "use cache";

  return (
    <footer className="mt-12 border-t bg-gray-100">
      <div className="mx-auto max-w-5xl p-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Kiiraay. Tous droits réservés.
      </div>
    </footer>
  );
}
