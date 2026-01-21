// lib/institutionCanonical.ts
export const institutionCanonicalMap: Record<string, string> = {
  "Sandia National Laboratory": "Sandia National Laboratories",
  "Sandia Natl. Labs": "Sandia National Laboratories",
  "Sandia NL": "Sandia National Laboratories",
};

export function canonicalInstitution(name: string): string {
  return institutionCanonicalMap[name] ?? name;
}
