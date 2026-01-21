"use client";

import React, { useMemo } from "react";
import type { LiteratureEntry } from "@/lib/types";
import { tagChipClass, tagKey, tagLabel, deriveTags } from "@/lib/tags";
import { formatAuthors } from "@/lib/reference";
import { canonicalInstitution } from "@/lib/institutionCanonical";

function kvRow(label: React.ReactNode, value: React.ReactNode) {
  if (value === undefined || value === null || value === "") return null;

  return (
    <div className="grid grid-cols-[80px_1fr] gap-x-4 items-start">
      <div className="text-slate-400 font-medium text-xs leading-tight">
        {label}
      </div>
      <div className="text-slate-100 break-words">{value}</div>
    </div>
  );
}

function joinOrEmpty(xs?: string[]) {
  return xs && xs.length > 0 ? xs.join(", ") : "";
}

function formatPct(x?: number): string {
  if (x === undefined || x === null) return "";
  const pct = x * 100;

  // Keep stored precision, trim trailing zeros.
  const s = pct.toFixed(6).replace(/\.?0+$/, "");
  return `${s}%`;
}

function sectionHeader(label: string) {
  return (
    <div className="text-[11px] font-extrabold tracking-wide text-slate-200">
      {label}
    </div>
  );
}

function subHeader(label: string) {
  return (
    <div className="text-[11px] font-bold text-slate-300 mt-2">{label}</div>
  );
}

function metricLine(left: string, right: React.ReactNode) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="text-slate-400">{left}</div>
      <div className="text-slate-100 text-right">{right}</div>
    </div>
  );
}

function chip(key: string, text: string) {
  return (
    <span
      key={key}
      className="inline-flex items-center rounded-md border border-slate-700 bg-slate-900/60 px-1.5 py-0.5 text-[10px] text-slate-200"
    >
      {text}
    </span>
  );
}


function MetricsBlock({ entry }: { entry: LiteratureEntry }) {
  const m = entry.metrics;
  if (!m) return null;

  const hasRb1q = (m.rb1q?.length ?? 0) > 0;
  const hasRb2q = (m.rb2q?.length ?? 0) > 0;
  const hasGates = (m.entanglingGates?.length ?? 0) > 0;
  const hasReadout = (m.readout ?? []).some(
    (r) => r.assignmentFidelity !== undefined || r.visibility !== undefined
  );
  const hasAny =
    m.numQubits !== undefined || hasRb1q || hasRb2q || hasGates || hasReadout;

  if (!hasAny) return null;

  return (
    <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/40 p-3 space-y-2">
      {sectionHeader("Qubit metrics")}

      {m.numQubits !== undefined ? metricLine("Qubits", m.numQubits) : null}

      {(hasRb1q || hasRb2q) && (
        <div>
          {subHeader("Randomized benchmarking")}
          {hasRb1q &&
            m.rb1q!.map((rb, i) => {
              const bits: React.ReactNode[] = [];
              if (rb.protocol) bits.push(chip(`rb-protocol-${i}`, rb.protocol));
              if (rb.gateSet) bits.push(chip(`rb-gateset-${i}`, rb.gateSet));
              if (rb.gateReported)
                bits.push(chip(`rb-gate-${i}`, rb.gateReported));

              return (
                <div key={`rb1q:${i}`} className="mt-1 space-y-0.5">
                  {metricLine(
                    "1Q",
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-slate-100 font-semibold">
                        {formatPct(rb.fidelity)}
                      </div>
                      {bits.length > 0 ? (
                        <div className="flex flex-wrap justify-end gap-1">
                          {bits}
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              );
            })}

          {hasRb2q &&
            m.rb2q!.map((rb, i) => {
              const bits: React.ReactNode[] = [];
              if (rb.protocol) bits.push(chip(`rb-protocol-${i}`, rb.protocol));
              if (rb.gateSet) bits.push(chip(`rb-gateset-${i}`, rb.gateSet));
              if (rb.gateReported)
                bits.push(chip(`rb-gate-${i}`, rb.gateReported));
              
              return (
                <div key={`rb2q:${i}`} className="mt-1 space-y-0.5">
                  {metricLine(
                    "2Q",
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-slate-100 font-semibold">
                        {formatPct(rb.fidelity)}
                      </div>
                      {bits.length > 0 ? (
                        <div className="flex flex-wrap justify-end gap-1">
                          {bits}
                        </div>
                      ) : null}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      )}

      {hasGates && (
        <div>
          {subHeader("Entangling gates")}
          {m.entanglingGates!.map((g, i) => {
            const bits: React.ReactNode[] = [];
            if (g.protocol) bits.push(chip(`gate-protocol-${i}`, g.protocol));
            if (g.durationNs !== undefined)
              bits.push(chip(`gate-dur-${i}`, `${g.durationNs} ns`));

            return (
              <div key={`gate:${i}`} className="mt-1">
                {metricLine(
                  g.gate,
                  <div className="flex flex-col items-end gap-1">
                    {g.fidelity !== undefined ? (
                      <div className="text-slate-100 font-semibold">
                        {formatPct(g.fidelity)}
                      </div>
                    ) : (
                      <div className="text-slate-400">—</div>
                    )}
                    {bits.length > 0 ? (
                      <div className="flex flex-wrap justify-end gap-1">
                        {bits}
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {hasReadout && (
        <div>
          {subHeader("Readout")}
          {(m.readout ?? [])
            .filter(
              (r) =>
                r.assignmentFidelity !== undefined || r.visibility !== undefined
            )
            .map((r, i) => {
              const bits: React.ReactNode[] = [];
              if (r.protocol) bits.push(chip(`ro-protocol-${i}`, r.protocol));

              return (
                <div key={`ro:${i}`} className="mt-1 space-y-1">
                  {r.assignmentFidelity !== undefined
                    ? metricLine(
                        "Assignment fidelity",
                        <span className="font-semibold">
                          {formatPct(r.assignmentFidelity)}
                        </span>
                      )
                    : null}

                  {r.visibility !== undefined
                    ? metricLine(
                        "Visibility",
                        <span className="font-semibold">
                          {formatPct(r.visibility)}
                        </span>
                      )
                    : null}

                  {bits.length > 0 ? (
                    <div className="flex flex-wrap justify-end gap-1">
                      {bits}
                    </div>
                  ) : null}
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}

export function LiteratureCard(props: {
  entry: LiteratureEntry;
  selected: boolean;
  expanded: boolean;
  onToggleExpand: () => void;
  onSelect: () => void;
}) {
  const { entry, selected, expanded } = props;

  const tags = useMemo(() => deriveTags(entry), [entry]);

  const isFoundational = useMemo(
    () => tags.some((t) => t.kind === "General" && t.value === "Foundational"),
    [tags]
  );

  const tagChips = useMemo(() => {
    return tags.map((t) => (
      <span key={tagKey(t)} className={tagChipClass(t)} title={tagLabel(t)}>
        {tagLabel(t)}
      </span>
    ));
  }, [tags]);

  let border = "border-slate-700 hover:border-slate-500";
  let ring = "";

  if (isFoundational) {
    border = "border-yellow-400/50";
    ring = "ring-2 ring-yellow-400/25";
  }

  if (selected) {
    border = "border-slate-200";
    ring = "ring-2 ring-slate-200/30";
  }

  const authorsLine = useMemo(
    () => formatAuthors(entry.authors),
    [entry.authors]
  );

  const fullReferenceLine = useMemo(() => {
    const parts: string[] = [];

    if (authorsLine) parts.push(authorsLine);
    if (entry.title) parts.push(`"${entry.title}."`);
    if (entry.reference) parts.push(entry.reference);

    return parts.join(", ").replace('".,', '".');
  }, [authorsLine, entry.title, entry.reference]);


  const substrateLine = joinOrEmpty(entry.substrateType);
  const qubitLine = joinOrEmpty(entry.qubitType);
  const displayInstitutions = useMemo(
    () => (entry.institutions ?? []).map(canonicalInstitution),
    [entry.institutions]
  );

  return (
    <div
      className={`rounded-2xl border ${border} ${ring} bg-slate-900/60 shadow-sm transition cursor-pointer`}
      onClick={() => props.onSelect()}
    >
      <div className="p-4">
        <div className="text-sm text-slate-100 leading-snug">
          <span className="font-semibold">{fullReferenceLine}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">{tagChips}</div>

        <div className="mt-4 flex items-center gap-2">
          <button
            className="text-xs font-semibold text-slate-300 hover:text-white"
            onClick={(e) => {
              e.stopPropagation();
              props.onToggleExpand();
            }}
          >
            {expanded ? "Collapse" : "Expand"}
          </button>

          {(entry.articleLink || entry.arxivLink) && (
            <div className="ml-auto flex items-center gap-3 text-xs">
              {entry.articleLink && (
                <a
                  className="text-slate-300 hover:text-white underline underline-offset-4"
                  href={entry.articleLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Article
                </a>
              )}
              {entry.arxivLink && (
                <a
                  className="text-slate-300 hover:text-white underline underline-offset-4"
                  href={entry.arxivLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  arXiv
                </a>
              )}
            </div>
          )}
        </div>

        <div
          className={`grid transition-all duration-200 ease-out ${
            expanded ? "grid-rows-[1fr] mt-4" : "grid-rows-[0fr]"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="overflow-hidden text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-3 space-y-2">
              {kvRow("Title", entry.title)}
              {kvRow("Authors", entry.authors.join(", "))}
              {kvRow("Year", entry.yearPublished)}
              {kvRow("Institutions", displayInstitutions.join(", "))}
              {kvRow("Journal", entry.journal)}
              {kvRow("Main Result", entry.mainResult)}
              {kvRow("Reference", fullReferenceLine)}

              {substrateLine ? kvRow("Substrate", substrateLine) : null}
              {qubitLine ? kvRow("Qubit Type", qubitLine) : null}

              <MetricsBlock entry={entry} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
