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
  const contentRef = useRef<HTMLDivElement | null>(null);
  const yearRefs = useRef(new Map<number, HTMLDivElement>());
  const [decadeLeadPx, setDecadeLeadPx] = useState(0);

  const [activeYear, setActiveYear] = useState<number | null>(
    byYear.years[0] ?? null
  );

  const [scrollerHeight, setScrollerHeight] = useState<number>(0);

  const [selectedScrubberYear, setSelectedScrubberYear] = useState<
    number | null
  >(null);

  const pendingYearRef = useRef<number | null>(null);
  const lockRef = useRef(false);
  const scrollEndTimerRef = useRef<number | null>(null);

  const [decadeMarkers, setDecadeMarkers] = useState<
    Array<{ decade: number; left: number }>
  >([]);

  function floorToDecade(y: number) {
    return Math.floor(y / 10) * 10;
  }

  function getScrollInsetPx(): number {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;

    const s = window.getComputedStyle(scroller);

    const scrollPadLeft = parseFloat((s as any).scrollPaddingLeft || "0") || 0;
    const padLeft = parseFloat(s.paddingLeft || "0") || 0;

    return scrollPadLeft + padLeft;
  }

  function getContentInsetLeftPx(): number {
    const content = contentRef.current;
    if (!content) return 0;

    const s = window.getComputedStyle(content);
    const padLeft = parseFloat(s.paddingLeft || "0") || 0;
    return padLeft;
  }


  function getTypicalColumnGapPx(): number {
    const years = byYear.years;
    const content = contentRef.current;
    if (!content || years.length < 2) return 16; // safe fallback

    const a = yearRefs.current.get(years[0]);
    const b = yearRefs.current.get(years[1]);
    if (!a || !b) return 16;

    const ar = a.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    const gap = br.left - ar.right;

    // If layout isn't ready yet, fallback
    return Number.isFinite(gap) && gap > 0 ? gap : 16;
  }

  function computeDecadeMarkers() {
    const years = byYear.years;
    const content = contentRef.current;
    if (!content || years.length === 0) {
      setDecadeMarkers([]);
      return;
    }

    // IMPORTANT: markers use the same decade list the scrubber is showing
    if (scrubber.mode !== "decade") {
      setDecadeMarkers([]);
      return;
    }

    const contentRect = content.getBoundingClientRect();
    const typicalGap = getTypicalColumnGapPx();
    setDecadeLeadPx(scrubber.mode === "decade" ? typicalGap : 0);

    const markers: Array<{ decade: number; left: number }> = [];

    for (const d of scrubber.years) {
      const anchorYear = resolveDecadeAnchorYear(d);
      if (anchorYear === null) continue;

      const anchorEl = yearRefs.current.get(anchorYear);
      if (!anchorEl) continue;

      const anchorRect = anchorEl.getBoundingClientRect();

      const anchorIdx = years.indexOf(anchorYear);
      const prevYear = anchorIdx > 0 ? years[anchorIdx - 1] : null;
      const prevEl = prevYear !== null ? yearRefs.current.get(prevYear) : null;

      let xViewport: number;

      if (prevEl) {
        const prevRect = prevEl.getBoundingClientRect();
        xViewport = (prevRect.right + anchorRect.left) / 2;
      } else {
        // emulate missing left gap so spacing matches normal case
        xViewport = anchorRect.left - typicalGap / 2;
      }

      const left = xViewport - contentRect.left;
      markers.push({ decade: d, left });
    }

    setDecadeMarkers(markers);
  }


  function resolveDecadeMarkerLeft(decade: number): number | null {
    const years = byYear.years;
    const content = contentRef.current;
    if (!content || years.length === 0) return null;

    const anchorYear = resolveDecadeAnchorYear(decade);
    if (anchorYear === null) return null;

    const anchorEl = yearRefs.current.get(anchorYear);
    if (!anchorEl) return null;

    const contentRect = content.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();
    const typicalGap = getTypicalColumnGapPx();

    const anchorIdx = years.indexOf(anchorYear);
    const prevYear = anchorIdx > 0 ? years[anchorIdx - 1] : null;
    const prevEl = prevYear !== null ? yearRefs.current.get(prevYear) : null;

    let xViewport: number;

    if (prevEl) {
      const prevRect = prevEl.getBoundingClientRect();
      xViewport = (prevRect.right + anchorRect.left) / 2;
    } else {
      xViewport = anchorRect.left - typicalGap / 2;
    }

    return xViewport - contentRect.left;
  }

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
      if (pendingYearRef.current !== null) {
        setActiveYear(pendingYearRef.current);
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

    const initial = computeActiveYearFromViewportCenter();
    if (initial !== null) setActiveYear(initial);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      if (scrollEndTimerRef.current)
        window.clearTimeout(scrollEndTimerRef.current);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [byYear.years]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => setScrollerHeight(scroller.clientHeight);
    update();

    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function resolveNearestYear(target: number): number | null {
    const years = byYear.years;
    if (years.length === 0) return null;

    if (yearRefs.current.has(target)) return target;

    let best = years[0];
    let bestDist = Math.abs(best - target);

    for (let i = 1; i < years.length; i++) {
      const y = years[i];
      const d = Math.abs(y - target);
      if (d < bestDist) {
        bestDist = d;
        best = y;
      }
    }
    return best;
  }

  function resolveDecadeAnchorYear(decade: number): number | null {
    const years = byYear.years;
    if (years.length === 0) return null;

    // Preferred: first entry that actually lives in that decade
    const inDecade = years.find((y) => floorToDecade(y) === decade);
    if (inDecade !== undefined) return inDecade;

    // Fallback (matches your decade button behavior): nearest year to that decade value
    return resolveNearestYear(decade);
  }


  function nudgeScroller() {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    scroller.animate(
      [
        { transform: "translateX(0px)" },
        { transform: "translateX(-8px)" },
        { transform: "translateX(0px)" },
      ],
      { duration: 180, easing: "ease-out" }
    );
  }

  function isDecadeBoundary(years: number[], index: number) {
    if (index === years.length - 1) return false;
    const y = years[index];
    const next = years[index + 1];
    return Math.floor(y / 10) !== Math.floor(next / 10);
  }

  const scrubber = useMemo(() => {
    const years = byYear.years;
    if (years.length === 0) {
      return { mode: "simple" as const, years: [] as number[] };
    }

    const min = years[0];
    const max = years[years.length - 1];
    const range = max - min + 1;

    if (range < 15) {
      return { mode: "simple" as const, years };
    }

    const decadeYears: number[] = [];
    const floor = (y: number) => Math.floor(y / 10) * 10;

    decadeYears.push(floor(min));
    for (let y = floor(min) + 10; y <= floor(max); y += 10) {
      decadeYears.push(y);
    }

    const endDecade = floor(max);
    if (decadeYears[decadeYears.length - 1] !== endDecade) {
      decadeYears.push(endDecade);
    }

    return { mode: "decade" as const, years: decadeYears };
  }, [byYear.years]);

  function scrollToYear(requestedYear: number) {
    setSelectedScrubberYear(requestedYear);

    const scroller = scrollerRef.current;
    const content = contentRef.current;
    if (!scroller || !content) return;

    if (scrubber.mode === "decade") {
      const left = resolveDecadeMarkerLeft(requestedYear);

      if (left === null) {
        const year = resolveNearestYear(requestedYear);
        if (year === null) return;

        const node = yearRefs.current.get(year);
        if (!node) return;

        const before = scroller.scrollLeft;

        lockRef.current = true;
        pendingYearRef.current = year;
        setActiveYear(year);

        node.scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
        armScrollEndFinalize();

        requestAnimationFrame(() => {
          const after = scroller.scrollLeft;
          if (Math.abs(after - before) < 1) {
            nudgeScroller();
            lockRef.current = false;
            pendingYearRef.current = null;
            if (scrollEndTimerRef.current) {
              window.clearTimeout(scrollEndTimerRef.current);
              scrollEndTimerRef.current = null;
            }
          }
        });

        return;
      }

      const inset = getScrollInsetPx();
      const target = Math.max(0, left - inset);

      const before = scroller.scrollLeft;

      scroller.scrollTo({ left: target, behavior: "smooth" });
      armScrollEndFinalize();

      requestAnimationFrame(() => {
        const after = scroller.scrollLeft;
        if (Math.abs(after - before) < 1) {
          nudgeScroller();
          if (scrollEndTimerRef.current) {
            window.clearTimeout(scrollEndTimerRef.current);
            scrollEndTimerRef.current = null;
          }
        }
      });

      const nearest = resolveNearestYear(requestedYear);
      if (nearest !== null) {
        lockRef.current = true;
        pendingYearRef.current = nearest;
        setActiveYear(nearest);
      }

      return;
    }

    const year = resolveNearestYear(requestedYear);
    if (year === null) return;

    const node = yearRefs.current.get(year);
    if (!node) return;

    lockRef.current = true;
    pendingYearRef.current = year;
    setActiveYear(year);

    const before = scroller.scrollLeft;

    node.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });

    armScrollEndFinalize();

    requestAnimationFrame(() => {
      const after = scroller.scrollLeft;
      if (Math.abs(after - before) < 1) {
        nudgeScroller();
        lockRef.current = false;
        pendingYearRef.current = null;
        if (scrollEndTimerRef.current) {
          window.clearTimeout(scrollEndTimerRef.current);
          scrollEndTimerRef.current = null;
        }
      }
    });
  }

  useEffect(() => {
    if (scrubber.years.length === 0) {
      setSelectedScrubberYear(null);
      return;
    }

    setSelectedScrubberYear((prev) => {
      if (prev !== null && scrubber.years.includes(prev)) return prev;
      return scrubber.years[0];
    });
  }, [scrubber.years]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => computeDecadeMarkers());

    const onResize = () => computeDecadeMarkers();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [byYear.years]);

  return (
    <div className="h-full w-full min-w-0">
      <div className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {scrubber.years.map((y) => {
              const isSelected = y === selectedScrubberYear;
              return (
                <button
                  key={y}
                  onClick={() => scrollToYear(y)}
                  className={[
                    "px-3 py-1.5 rounded-lg text-sm font-semibold border transition",
                    isSelected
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

      <div
        ref={scrollerRef}
        className="h-full w-full overflow-x-auto no-scrollbar scroll-pl-3"
      >
        <div
          ref={contentRef}
          className="relative min-w-max px-4 py-4"
          style={
            scrubber.mode === "decade"
              ? { paddingLeft: 16 + decadeLeadPx }
              : undefined
          }
        >
          {decadeMarkers.map((m) => (
            <div
              key={m.decade}
              className="pointer-events-none absolute z-0"
              style={{
                left: m.left,
                top: 0,
                height: scrollerHeight,
                transform: "translateX(-0.5px)",
              }}
            >
              <div className="absolute inset-y-0 border-l border-dashed border-slate-700/70" />

              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="bg-slate-950/90 px-3 py-3 rounded-md">
                  <div
                    className="text-[11px] font-semibold tracking-wider text-slate-700/70"
                    style={{
                      transform: "rotate(-90deg)",
                      transformOrigin: "center",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {m.decade}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="relative z-10 flex items-start gap-4">
            {byYear.years.map((year, index) => {
              const entries = byYear.map.get(year) ?? [];
              const addDecadeGap = isDecadeBoundary(byYear.years, index);

              return (
                <div
                  key={year}
                  ref={(el) => {
                    if (el) yearRefs.current.set(year, el);
                    else yearRefs.current.delete(year);
                  }}
                  className={[
                    "w-[380px] flex-none",
                    addDecadeGap ? "mr-6" : "",
                  ].join(" ")}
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
