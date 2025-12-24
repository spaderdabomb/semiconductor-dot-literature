import type {
  AppState,
  FilterState,
  SortKey,
  TagGroupMode,
  ViewMode,
} from "./types";

import {
  isGeneralTagValue,
  isQubitTypeValue,
  isSubstrateTypeValue,
} from "./tags";

function splitCSV(s: string | null): string[] {
  if (!s) return [];
  return s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

function joinCSV(xs: readonly string[]): string {
  return xs.join(",");
}

function parseGeneralMatchMode(
  v: string | null,
  fallback: FilterState["generalMatchMode"],
): FilterState["generalMatchMode"] {
  if (v === "all") return "all";
  if (v === "any") return "any";
  return fallback;
}

export function parseStateFromSearchParams(
  searchParams: ReadonlyURLSearchParams,
  defaultState: AppState,
): AppState {
  const view =
    (searchParams.get("view") as ViewMode) ?? defaultState.viewMode;

  const group =
    (searchParams.get("group") as TagGroupMode) ??
    defaultState.tagGroupMode;

  const sort =
    (searchParams.get("sort") as SortKey) ?? defaultState.sortKey;

  const filters: FilterState = {
    ...defaultState.filters,

    search:
      searchParams.get("q") ?? defaultState.filters.search,

    generalMatchMode: parseGeneralMatchMode(
      searchParams.get("gmm"),
      defaultState.filters.generalMatchMode,
    ),

    selectedGeneralTags: splitCSV(searchParams.get("gt")).filter(
      isGeneralTagValue,
    ),

    selectedSubstrateTypes: splitCSV(searchParams.get("st")).filter(
      isSubstrateTypeValue,
    ),

    selectedQubitTypes: splitCSV(searchParams.get("qt")).filter(
      isQubitTypeValue,
    ),

    selectedInstitutions: splitCSV(searchParams.get("inst")),

    yearMin: searchParams.get("ymin")
      ? Number(searchParams.get("ymin"))
      : defaultState.filters.yearMin,

    yearMax: searchParams.get("ymax")
      ? Number(searchParams.get("ymax"))
      : defaultState.filters.yearMax,
  };

  return {
    ...defaultState,
    viewMode: view,
    tagGroupMode: group,
    sortKey: sort,
    filters,
  };
}

export function stateToQueryString(state: AppState): string {
  const sp = new URLSearchParams();

  sp.set("view", state.viewMode);
  sp.set("group", state.tagGroupMode);
  sp.set("sort", state.sortKey);

  if (state.filters.search.trim())
    sp.set("q", state.filters.search.trim());

  // Only store if not default, to keep URLs clean.
  if (state.filters.generalMatchMode !== "any")
    sp.set("gmm", state.filters.generalMatchMode);

  if (state.filters.selectedGeneralTags.length)
    sp.set("gt", joinCSV(state.filters.selectedGeneralTags));

  if (state.filters.selectedSubstrateTypes.length)
    sp.set("st", joinCSV(state.filters.selectedSubstrateTypes));

  if (state.filters.selectedQubitTypes.length)
    sp.set("qt", joinCSV(state.filters.selectedQubitTypes));

  if (state.filters.selectedInstitutions.length)
    sp.set("inst", joinCSV(state.filters.selectedInstitutions));

  if (state.filters.yearMin !== null)
    sp.set("ymin", String(state.filters.yearMin));

  if (state.filters.yearMax !== null)
    sp.set("ymax", String(state.filters.yearMax));

  return sp.toString();
}
