"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { LiteratureEntry } from "@/lib/types";
import { LiteratureCard } from "@/components/LiteratureCard";

export function TimelineView(props: {
  entries: LiteratureEntry[];
  selectedEntryId: string | null;
  expandedEntryIds: Set<string>;
  onSelect: (id: string) => void;
  onToggleExpand: (id: string) => void;
}) {
  const byYear = useMemo(() => {
    const map = new Map<number, LiteratureEntry[]>();
    for (const e of props.entries) {
      const arr = map.get(e.yearPublished) ?? [];
      arr.push(e);
      map.set(e.yearPublished, arr);
    }
    const years = [...map.keys()].sort((a, b) => a - b);
    return { map, years };
  }, [props.entries]);

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const yearRefs = useRef(new Map<number, HTMLDivElement>());

  const [activeYear, setActiveYear] = useState<number | null>(
    byYear.years[0] ?? null
  );

  // When user clicks a year button, we "own" the highlight until scrolling ends.
  const pendingYearRef = useRef<number | null>(null);
  const lockRef = useRef(false);
  const scrollEndTimerRef = useRef<number | null>(null);

  function computeActiveYearFromViewportCenter(): number | null {
    const scroller = scrollerRef.current;
    if (!scroller) return null;

    const years = byYear.years;
    if (years.length === 0) return null;

    const viewportCenterX = scroller.scrollLeft + scroller.clientWidth / 2;

    let bestYear = years[0];
    let bestDist = Number.POSITIVE_INFINITY;

    for (const y of years) {
      const el = yearRefs.current.get(y);
      if (!el) continue;

      const colCenterX = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(colCenterX - viewportCenterX);

      if (dist < bestDist) {
        bestDist = dist;
        bestYear = y;
      }
    }
    return bestYear;
  }

  function armScrollEndFinalize() {
    if (scrollEndTimerRef.current)
      window.clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = window.setTimeout(() => {
      // No scroll events for a bit => scroll ended
      if (pendingYearRef.current !== null) {
        setActiveYear(pendingYearRef.current); // enforce clicked year
      } else {
        const y = computeActiveYearFromViewportCenter();
        if (y !== null) setActiveYear(y);
      }
      lockRef.current = false;
      pendingYearRef.current = null;
      scrollEndTimerRef.current = null;
    }, 140);
  }

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    let raf = 0;

    const onScroll = () => {
      // Every scroll event: we're in motion; finalize after it settles
      armScrollEndFinalize();

      if (lockRef.current) return;

      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = computeActiveYearFromViewportCenter();
        if (y !== null) setActiveYear(y);
      });
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });

    // initial
    const initial = computeActiveYearFromViewportCenter();
    if (initial !== null) setActiveYear(initial);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      if (scrollEndTimerRef.current)
        window.clearTimeout(scrollEndTimerRef.current);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [byYear.years]);

  function scrollToYear(year: number) {
    const node = yearRefs.current.get(year);
    if (!node) return;

    // Lock highlight to the clicked year until scrolling stops
    lockRef.current = true;
    pendingYearRef.current = year;
    setActiveYear(year);

    node.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });

    // In case browser doesn't emit enough scroll events, still finalize
    armScrollEndFinalize();
  }

  return (
    <div className="h-full w-full min-w-0">
      {/* Year scrubber */}
      <div className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {byYear.years.map((y) => {
              const isActive = y === activeYear;
              return (
                <button
                  key={y}
                  onClick={() => scrollToYear(y)}
                  className={[
                    "px-3 py-1.5 rounded-lg text-sm font-semibold border transition",
                    isActive
                      ? "bg-slate-100 text-slate-900 border-slate-200"
                      : "bg-transparent text-slate-200 border-slate-700 hover:bg-slate-800/50",
                  ].join(" ")}
                >
                  {y}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline scroller */}
      <div
        ref={scrollerRef}
        className="h-full w-full overflow-x-auto no-scrollbar"
      >
        {" "}
        <div className="min-w-max px-4 py-4">
          <div className="flex items-start gap-4">
            {byYear.years.map((year) => {
              const entries = byYear.map.get(year) ?? [];
              return (
                <div
                  key={year}
                  ref={(el) => {
                    if (el) yearRefs.current.set(year, el);
                    else yearRefs.current.delete(year);
                  }}
                  className="w-[380px] flex-none"
                >
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2">
                    <div className="text-sm font-extrabold text-slate-100">
                      {year}
                    </div>
                    <div className="text-xs text-slate-400">
                      {entries.length} entries
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-3">
                    {entries.map((e) => (
                      <LiteratureCard
                        key={e.id}
                        entry={e}
                        selected={props.selectedEntryId === e.id}
                        expanded={props.expandedEntryIds.has(e.id)}
                        onSelect={() => props.onSelect(e.id)}
                        onToggleExpand={() => props.onToggleExpand(e.id)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {byYear.years.length === 0 && (
            <div className="p-8 text-slate-300">No results.</div>
          )}
        </div>
      </div>
    </div>
  );
}
