import type { GeneralTag, QubitType, SubstrateType, Tag, TagGroupMode, LiteratureEntry } from "./types";

export const GENERAL_TAGS: readonly GeneralTag[] = [
  "Foundational",
  "Review Article",
  "Experimental",
  "Readout",
  "One Qubit",
  "Two Qubit",
  "Multi Qubit (3+)",
  "Model",
  "Measurement Technique",
  "Fabrication",
  "Dynamic Decoupling",
];

export const SUBSTRATE_TYPES: readonly SubstrateType[] = [
  "SiMOS",
  "SiGe",
  "Ge",
  "GaAs",
  "Donor",
  "Other",
];

export const QUBIT_TYPES: readonly QubitType[] = [
  "Loss-DiVincenzo",
  "Exchange Only",
  "Singlet-Triplet",
  "Hybrid",
  "Charge",
  "RX",
  "XRX",
  "Donor",
];

export function tagKey(t: Tag): string {
  return `${t.kind}:${t.value}`;
}

export function tagLabel(tag: Tag): string {
  if (tag.kind === "Qubit Type") {
    return `${tag.value} Qubit`;
  }

  return `${tag.value}`;
}

export function deriveTags(e: LiteratureEntry): Tag[] {
  const tags: Tag[] = [];

  for (const g of e.generalTags ?? []) {
    tags.push({ kind: "General", value: g });
  }

  for (const s of e.substrateType ?? []) {
    tags.push({ kind: "Substrate Type", value: s });
  }

  for (const q of e.qubitType ?? []) {
    tags.push({ kind: "Qubit Type", value: q });
  }

  return tags;
}



/* ---------- Type guards (this fixes your URL parsing issue) ---------- */

export function isGeneralTagValue(v: string): v is GeneralTag {
  return (GENERAL_TAGS as readonly string[]).includes(v);
}

export function isSubstrateTypeValue(v: string): v is SubstrateType {
  return (SUBSTRATE_TYPES as readonly string[]).includes(v);
}

export function isQubitTypeValue(v: string): v is QubitType {
  return (QUBIT_TYPES as readonly string[]).includes(v);
}

/* ---------- Chip styling ---------- */

const CHIP_BASE =
  "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium border select-none";

const COLOR_MAP: Record<string, string> = {
  // General
  "General:Readout": "bg-emerald-500/15 border-emerald-500/30 text-emerald-200",
  "General:One Qubit": "bg-sky-500/15 border-sky-500/30 text-sky-200",
  "General:Two Qubit": "bg-violet-500/15 border-violet-500/30 text-violet-200",
  "General:Multi Qubit": "bg-fuchsia-500/15 border-fuchsia-500/30 text-fuchsia-200",
  "General:Model": "bg-amber-500/15 border-amber-500/30 text-amber-200",
  "General:Measurement Technique": "bg-cyan-500/15 border-cyan-500/30 text-cyan-200",
  "General:Fabrication": "bg-orange-500/15 border-orange-500/30 text-orange-200",
  "General:Dynamic Decoupling": "bg-rose-500/15 border-rose-500/30 text-rose-200",
  "General:Review Article": "bg-yellow-500/15 border-yellow-500/30 text-yellow-200",
  "General:Foundational": "bg-yellow-400/20 border-yellow-400/40 text-yellow-100",

  // Substrate Type
  "Substrate Type:SiMOS": "bg-lime-500/15 border-lime-500/30 text-lime-200",
  "Substrate Type:SiGe": "bg-green-500/15 border-green-500/30 text-green-200",
  "Substrate Type:Ge": "bg-teal-500/15 border-teal-500/30 text-teal-200",

  // Qubit Type
  "Qubit Type:Loss-DiVincenzo": "bg-indigo-500/15 border-indigo-500/30 text-indigo-200",
  "Qubit Type:Exchange Only": "bg-blue-500/15 border-blue-500/30 text-blue-200",
  "Qubit Type:Singlet-Triplet": "bg-purple-500/15 border-purple-500/30 text-purple-200",
  "Qubit Type:Hybrid": "bg-pink-500/15 border-pink-500/30 text-pink-200",
  "Qubit Type:Charge": "bg-red-500/15 border-red-500/30 text-red-200",
  "Qubit Type:XRX": "bg-slate-500/20 border-slate-500/30 text-slate-200",
};

export function tagChipClass(t: Tag): string {
  const k = `${t.kind}:${t.value}`;
  return `${CHIP_BASE} ${
    COLOR_MAP[k] ?? "bg-slate-500/15 border-slate-500/30 text-slate-200"
  }`;
}

export function groupHeaderLabel(mode: TagGroupMode, value: string): string {
  if (mode === "General") return value;
  return `${mode}: ${value}`;
}
