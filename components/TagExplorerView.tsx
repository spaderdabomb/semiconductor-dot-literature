"use client";

import React, { useMemo } from "react";
import type { LiteratureEntry, TagGroupMode } from "@/lib/types";
import { groupHeaderLabel } from "@/lib/tags";
import { LiteratureCard } from "@/components/LiteratureCard";

type Group = { key: string; label: string; entries: LiteratureEntry[] };

export function TagExplorerView(props: {
  entries: LiteratureEntry[];
  groupMode: TagGroupMode;

  selectedEntryId: string | null;
  expandedEntryIds: Set<string>;
  onSelect: (id: string) => void;
  onToggleExpand: (id: string) => void;
}) {
  const groups = useMemo<Group[]>(() => {
    const map = new Map<string, Group>();

    for (const e of props.entries) {
      const values = new Set<string>();

      if (props.groupMode === "General") {
        for (const gt of e.generalTags) values.add(gt);
      } else if (props.groupMode === "Substrate Type") {
        for (const st of e.substrateType ?? []) values.add(st);
      } else if (props.groupMode === "Qubit Type") {
        for (const qt of e.qubitType ?? []) values.add(qt);
      }

      for (const v of values) {
        const k = v;
        const label = groupHeaderLabel(props.groupMode, v);
        const g = map.get(k) ?? { key: k, label, entries: [] };
        g.entries.push(e);
        map.set(k, g);
      }
    }

    const arr = [...map.values()];
    arr.sort((a, b) => a.label.localeCompare(b.label));
    for (const g of arr)
      g.entries.sort((x, y) => y.yearPublished - x.yearPublished);
    return arr;
  }, [props.entries, props.groupMode]);

  return (
    <div className="h-full w-full overflow-y-auto">
      <div className="px-4 py-4">
        <div className="flex flex-col gap-6">
          {groups.map((g) => (
            <div
              key={g.key}
              className="rounded-2xl border border-slate-800 bg-slate-950/40"
            >
              <div className="flex items-end justify-between px-4 py-3 border-b border-slate-800">
                <div>
                  <div className="text-sm font-extrabold text-slate-100">
                    {g.label}
                  </div>
                  <div className="text-xs text-slate-400">
                    {g.entries.length} entries
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  {props.groupMode === "General"
                    ? "Entries may appear in multiple groups."
                    : "Grouped by type."}
                </div>
              </div>

              <div className="p-4">
                <div className="flex flex-col gap-3">
                  {g.entries.map((e) => (
                    <LiteratureCard
                      key={`${g.key}:${e.id}`}
                      entry={e}
                      selected={props.selectedEntryId === e.id}
                      expanded={props.expandedEntryIds.has(e.id)}
                      onSelect={() => props.onSelect(e.id)}
                      onToggleExpand={() => props.onToggleExpand(e.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}

          {groups.length === 0 && (
            <div className="p-8 text-slate-300">No results.</div>
          )}
        </div>
      </div>
    </div>
  );
}
