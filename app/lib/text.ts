const ENTITES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
};

/** Retire les balises HTML et décode les entités courantes (&nbsp;, &amp;...). */
export function stripHtml(html: string | null | undefined): string {
  if (!html) return "";

  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&(amp|lt|gt|quot|apos|#39);/g, (e) => ENTITES[e] ?? e)
    .replace(/\s+/g, " ")
    .trim();
}
