import type { FilterState, LiteratureEntry, SortKey, Tag, TagGroupMode } from "./types";
import { canonicalInstitution } from "@/lib/institutionCanonical"; // <-- ADD

function norm(s: string): string {
  return s.trim().toLowerCase();
}

function firstAuthorOf(e: LiteratureEntry): string {
  return e.authors?.[0] ?? "";
}

function entrySearchHaystack(e: LiteratureEntry): string {
  return norm(
    [
      e.title,
      e.authors.join(" "),
      e.journal,
      e.reference,
      e.mainResult,
      e.institutions.map(canonicalInstitution).join(" "),
      e.generalTags.join(" "),
      (e.substrateType ?? []).join(" "),
      (e.qubitType ?? []).join(" "),
    ].join(" | "),
  );
}

function overlaps<T extends string>(entryValues: readonly T[] | undefined, selected: readonly T[]): boolean {
  if (selected.length === 0) return true;
  if (!entryValues || entryValues.length === 0) return false;

  const set = new Set(entryValues);
  return selected.some((v) => set.has(v));
}

function matchesGeneralTags(
  entryTags: readonly string[],
  selected: readonly string[],
  mode: "any" | "all",
): boolean {
  if (selected.length === 0) return true;

  const set = new Set(entryTags);

  if (mode === "all") {
    return selected.every((t) => set.has(t));
  }

  return selected.some((t) => set.has(t));
}

export function matchesFilters(e: LiteratureEntry, f: FilterState): boolean {
  if (f.yearMin !== null && e.yearPublished < f.yearMin) return false;
  if (f.yearMax !== null && e.yearPublished > f.yearMax) return false;

  if (!overlaps(e.substrateType, f.selectedSubstrateTypes)) return false;
  if (!overlaps(e.qubitType, f.selectedQubitTypes)) return false;

  if (f.selectedInstitutions.length > 0) {
    const instSet = new Set(e.institutions.map((x) => norm(canonicalInstitution(x))));
    if (
      !f.selectedInstitutions.some((x) =>
        instSet.has(norm(canonicalInstitution(x)))
      )
    )
      return false;
  }

  if (!matchesGeneralTags(e.generalTags, f.selectedGeneralTags, f.generalMatchMode))
    return false;

  if (f.search.trim().length > 0) {
    const hay = entrySearchHaystack(e);
    if (!hay.includes(norm(f.search))) return false;
  }

  return true;
}

export function sortEntries(entries: LiteratureEntry[], sortKey: SortKey): LiteratureEntry[] {
  const arr = [...entries];

  arr.sort((a, b) => {
    const aFA = firstAuthorOf(a);
    const bFA = firstAuthorOf(b);

    switch (sortKey) {
      case "yearDesc":
        return b.yearPublished - a.yearPublished || aFA.localeCompare(bFA);

      case "yearAsc":
        return a.yearPublished - b.yearPublished || aFA.localeCompare(bFA);

      case "authorAsc":
        return aFA.localeCompare(bFA) || b.yearPublished - a.yearPublished;

      case "journalAsc":
        return a.journal.localeCompare(b.journal) || b.yearPublished - a.yearPublished;

      case "piAsc":
        return aFA.localeCompare(bFA) || b.yearPublished - a.yearPublished;

      default:
        return 0;
    }
  });

  return arr;
}

export function yearsRange(entries: LiteratureEntry[]): { min: number; max: number } {
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;

  for (const e of entries) {
    min = Math.min(min, e.yearPublished);
    max = Math.max(max, e.yearPublished);
  }

  if (!isFinite(min) || !isFinite(max)) return { min: 2000, max: 2000 };
  return { min, max };
}

export function institutionsList(entries: LiteratureEntry[]): string[] {
  const set = new Set<string>();
  for (const e of entries) {
    for (const inst of e.institutions) set.add(canonicalInstitution(inst)); // <-- CHANGE
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function groupValueForMode(tag: Tag, mode: TagGroupMode): string | null {
  if (mode === "General") return tag.kind === "General" ? tag.value : null;
  if (mode === "Substrate Type") return tag.kind === "Substrate Type" ? tag.value : null;
  if (mode === "Qubit Type") return tag.kind === "Qubit Type" ? tag.value : null;
  return null;
}
