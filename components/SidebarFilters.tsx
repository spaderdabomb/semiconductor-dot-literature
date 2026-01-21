"use client";

import React, { useMemo } from "react";
import type { FilterState, LiteratureEntry } from "@/lib/types";
import { GENERAL_TAGS, QUBIT_TYPES, SUBSTRATE_TYPES } from "@/lib/tags";
import { institutionsList, yearsRange } from "@/lib/filterSort";
import {
  Button,
  CheckboxRow,
  Input,
  Label,
  Select,
} from "@/components/controls";

function toggleInArray<T>(arr: T[], v: T, on: boolean): T[] {
  if (on) return arr.includes(v) ? arr : [...arr, v];
  return arr.filter((x) => x !== v);
}

export function SidebarFilters(props: {
  allEntries: LiteratureEntry[];
  filteredCount: number;
  totalCount: number;

  filters: FilterState;
  onChange: (next: FilterState) => void;
  onClear: () => void;
}) {
  const years = useMemo(() => yearsRange(props.allEntries), [props.allEntries]);
  const insts = useMemo(
    () => institutionsList(props.allEntries),
    [props.allEntries]
  );

  const f = props.filters;

  return (
    <div className="h-screen w-[340px] flex-none overflow-y-auto border-r border-slate-800 bg-slate-950/60">
      <div className="p-4">
        <div className="text-sm font-extrabold text-slate-100">Filters</div>
        <div className="mt-1 text-xs text-slate-400">
          Showing{" "}
          <span className="text-slate-100 font-semibold">
            {props.filteredCount}
          </span>{" "}
          of{" "}
          <span className="text-slate-100 font-semibold">
            {props.totalCount}
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <Button variant="ghost" onClick={props.onClear} className="w-full">
            Clear filters
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label>Search</Label>
            <Input
              value={f.search}
              onChange={(e) => props.onChange({ ...f, search: e.target.value })}
              placeholder="Title, author, PI, journal, tags…"
            />
          </div>

          <div className="space-y-2">
            <Label>Year range</Label>
            <div className="grid grid-cols-2 gap-2">
              <Select
                value={f.yearMin ?? ""}
                onChange={(e) =>
                  props.onChange({
                    ...f,
                    yearMin: e.target.value ? Number(e.target.value) : null,
                  })
                }
              >
                <option value="">Min</option>
                {Array.from(
                  { length: years.max - years.min + 1 },
                  (_, i) => years.min + i
                ).map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </Select>

              <Select
                value={f.yearMax ?? ""}
                onChange={(e) =>
                  props.onChange({
                    ...f,
                    yearMax: e.target.value ? Number(e.target.value) : null,
                  })
                }
              >
                <option value="">Max</option>
                {Array.from(
                  { length: years.max - years.min + 1 },
                  (_, i) => years.min + i
                ).map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </Select>
            </div>
            <div className="text-xs text-slate-500">
              Data range: {years.min}–{years.max}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>General tags</Label>

              <div className="inline-flex overflow-hidden rounded-lg border border-slate-800">
                <button
                  type="button"
                  className={`px-2 py-1 text-[11px] ${
                    f.generalMatchMode === "any"
                      ? "bg-slate-100 text-slate-950"
                      : "bg-transparent text-slate-300"
                  }`}
                  onClick={() =>
                    props.onChange({ ...f, generalMatchMode: "any" })
                  }
                  aria-pressed={f.generalMatchMode === "any"}
                >
                  Any
                </button>
                <button
                  type="button"
                  className={`px-2 py-1 text-[11px] ${
                    f.generalMatchMode === "all"
                      ? "bg-slate-100 text-slate-950"
                      : "bg-transparent text-slate-300"
                  }`}
                  onClick={() =>
                    props.onChange({ ...f, generalMatchMode: "all" })
                  }
                  aria-pressed={f.generalMatchMode === "all"}
                >
                  All
                </button>
              </div>
            </div>

            <div className="max-h-44 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/40 p-2 space-y-1">
              {GENERAL_TAGS.map((gt) => (
                <CheckboxRow
                  key={gt}
                  label={gt}
                  checked={f.selectedGeneralTags.includes(gt)}
                  onChange={(on) =>
                    props.onChange({
                      ...f,
                      selectedGeneralTags: toggleInArray(
                        f.selectedGeneralTags,
                        gt,
                        on
                      ),
                    })
                  }
                />
              ))}
            </div>

            <div className="text-[11px] text-slate-500">
              {f.generalMatchMode === "all"
                ? "Requires all selected tags."
                : "Matches any selected tag."}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Substrate type (match any)</Label>
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-2 space-y-1">
              {SUBSTRATE_TYPES.map((st) => (
                <CheckboxRow
                  key={st}
                  label={st}
                  checked={f.selectedSubstrateTypes.includes(st)}
                  onChange={(on) =>
                    props.onChange({
                      ...f,
                      selectedSubstrateTypes: toggleInArray(
                        f.selectedSubstrateTypes,
                        st,
                        on
                      ),
                    })
                  }
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Qubit type (match any)</Label>
            <div className="max-h-44 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/40 p-2 space-y-1">
              {QUBIT_TYPES.map((qt) => (
                <CheckboxRow
                  key={qt}
                  label={qt}
                  checked={f.selectedQubitTypes.includes(qt)}
                  onChange={(on) =>
                    props.onChange({
                      ...f,
                      selectedQubitTypes: toggleInArray(
                        f.selectedQubitTypes,
                        qt,
                        on
                      ),
                    })
                  }
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Institutions (match any)</Label>
            <div className="max-h-44 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/40 p-2 space-y-1">
              {insts.map((inst) => (
                <CheckboxRow
                  key={inst}
                  label={inst}
                  checked={f.selectedInstitutions.includes(inst)}
                  onChange={(on) =>
                    props.onChange({
                      ...f,
                      selectedInstitutions: toggleInArray(
                        f.selectedInstitutions,
                        inst,
                        on
                      ),
                    })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
