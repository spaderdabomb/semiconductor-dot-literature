"use client";

import React from "react";
import type { SortKey, TagGroupMode, ViewMode } from "@/lib/types";
import { Button, Input, Select } from "@/components/controls";

export function HeaderBar(props: {
  viewMode: ViewMode;
  onChangeViewMode: (v: ViewMode) => void;

  tagGroupMode: TagGroupMode;
  onChangeTagGroupMode: (m: TagGroupMode) => void;

  sortKey: SortKey;
  onChangeSortKey: (s: SortKey) => void;

  search: string;
  onChangeSearch: (s: string) => void;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-800 bg-slate-950/60 px-4 py-3">
      <div className="min-w-[260px]">
        <div className="text-sm font-extrabold text-slate-100">
          Semiconductor Dot Literature
        </div>
        <div className="text-xs text-slate-400">Timeline + tag explorer</div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={props.viewMode === "timeline" ? "primary" : "ghost"}
          onClick={() => props.onChangeViewMode("timeline")}
        >
          Timeline
        </Button>
        <Button
          variant={props.viewMode === "tags" ? "primary" : "ghost"}
          onClick={() => props.onChangeViewMode("tags")}
        >
          Tags
        </Button>
      </div>

      {props.viewMode === "tags" && (
        <div className="w-[240px]">
          <Select
            value={props.tagGroupMode}
            onChange={(e) =>
              props.onChangeTagGroupMode(e.target.value as TagGroupMode)
            }
          >
            <option value="General">Group: General</option>
            <option value="Substrate Type">Group: Substrate Type</option>
            <option value="Qubit Type">Group: Qubit Type</option>
          </Select>
        </div>
      )}

      <div className="w-[240px]">
        <Select
          value={props.sortKey}
          onChange={(e) => props.onChangeSortKey(e.target.value as SortKey)}
        >
          <option value="yearDesc">Sort: Year (new → old)</option>
          <option value="yearAsc">Sort: Year (old → new)</option>
          <option value="authorAsc">Sort: 1st author (A→Z)</option>
          <option value="piAsc">Sort: PI (A→Z)</option>
          <option value="journalAsc">Sort: Journal (A→Z)</option>
        </Select>
      </div>

      <div className="ml-auto w-[420px]">
        <Input
          value={props.search}
          onChange={(e) => props.onChangeSearch(e.target.value)}
          placeholder="Search title, author, PI, journal, reference, tags…"
        />
      </div>
    </div>
  );
}
