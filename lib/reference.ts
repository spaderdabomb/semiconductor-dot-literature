export function formatAuthors(authors: string[]): string {
  if (!authors || authors.length === 0) return "";
  if (authors.length > 3) return `${authors[0]} et al.`;
  return authors.join(", ");
}
