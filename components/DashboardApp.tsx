"use client";

import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { literatureData } from "@/data/literatureData";
import type {
  AppState,
  FilterState,
  SortKey,
  TagGroupMode,
  ViewMode,
} from "@/lib/types";
import { matchesFilters, sortEntries } from "@/lib/filterSort";
import { parseStateFromSearchParams, stateToQueryString } from "@/lib/urlState";

import { AppLayout } from "@/components/AppLayout";
import { HeaderBar } from "@/components/HeaderBar";
import { SidebarFilters } from "@/components/SidebarFilters";
import { TimelineView } from "@/components/TimelineView";
import { TagExplorerView } from "@/components/TagExplorerView";

const defaultFilters: FilterState = {
  search: "",
  selectedGeneralTags: [],
  selectedSubstrateTypes: [],
  selectedQubitTypes: [],
  generalMatchMode: "any",
  yearMin: null,
  yearMax: null,
  selectedInstitutions: [],
};

const defaultState: AppState = {
  viewMode: "timeline",
  tagGroupMode: "General",
  sortKey: "yearDesc",
  filters: defaultFilters,
  selectedEntryId: null,
  expandedEntryIds: new Set<string>(),
};

export default function DashboardApp() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialState = useMemo(() => {
    return parseStateFromSearchParams(searchParams, defaultState);
  }, [searchParams]);

  const [state, setState] = useState<AppState>(initialState);

  // If user loads a URL with params, sync state (without fighting user interactions afterwards)
  useEffect(() => {
    setState(initialState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialState.viewMode,
    initialState.tagGroupMode,
    initialState.sortKey,
    JSON.stringify(initialState.filters),
  ]);

  const filteredSorted = useMemo(() => {
    const filtered = literatureData.filter((e) =>
      matchesFilters(e, state.filters)
    );
    return sortEntries(filtered, state.sortKey);
  }, [state.filters, state.sortKey]);

  // URL sync (client-side, Next-safe)
  useEffect(() => {
    const qs = stateToQueryString(state);
    router.replace(`${pathname}?${qs}`, { scroll: false });
  }, [
    router,
    pathname,
    state.viewMode,
    state.tagGroupMode,
    state.sortKey,
    state.filters,
  ]);

  function setFilters(next: FilterState) {
    setState((s) => ({ ...s, filters: next }));
  }

  function clearFilters() {
    setState((s) => ({ ...s, filters: defaultFilters }));
  }

  function selectEntry(id: string) {
    setState((s) => ({ ...s, selectedEntryId: id }));
  }

  function toggleExpand(id: string) {
    setState((s) => {
      const next = new Set(s.expandedEntryIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { ...s, expandedEntryIds: next, selectedEntryId: id };
    });
  }

  return (
    <AppLayout
      sidebar={
        <SidebarFilters
          allEntries={literatureData}
          filteredCount={filteredSorted.length}
          totalCount={literatureData.length}
          filters={state.filters}
          onChange={setFilters}
          onClear={clearFilters}
        />
      }
      header={
        <HeaderBar
          viewMode={state.viewMode}
          onChangeViewMode={(v: ViewMode) =>
            setState((s) => ({ ...s, viewMode: v }))
          }
          tagGroupMode={state.tagGroupMode}
          onChangeTagGroupMode={(m: TagGroupMode) =>
            setState((s) => ({ ...s, tagGroupMode: m }))
          }
          sortKey={state.sortKey}
          onChangeSortKey={(k: SortKey) =>
            setState((s) => ({ ...s, sortKey: k }))
          }
          search={state.filters.search}
          onChangeSearch={(q) => setFilters({ ...state.filters, search: q })}
        />
      }
      content={
        state.viewMode === "timeline" ? (
          <TimelineView
            entries={filteredSorted}
            selectedEntryId={state.selectedEntryId}
            expandedEntryIds={state.expandedEntryIds}
            onSelect={selectEntry}
            onToggleExpand={toggleExpand}
          />
        ) : (
          <TagExplorerView
            entries={filteredSorted}
            groupMode={state.tagGroupMode}
            selectedEntryId={state.selectedEntryId}
            expandedEntryIds={state.expandedEntryIds}
            onSelect={selectEntry}
            onToggleExpand={toggleExpand}
          />
        )
      }
    />
  );
}
