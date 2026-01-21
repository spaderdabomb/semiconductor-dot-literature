export type SubstrateType = "SiMOS" | "SiGe" | "Ge" | "GaAs" | "Donor" | "Other";
export type QubitType =
  | "Loss-DiVincenzo"
  | "Exchange Only"
  | "Singlet-Triplet"
  | "Hybrid"
  | "Charge"
  | "RX"
  | "XRX"
  | "Donor";

export type GeneralTag =
  | "Readout"
  | "One Qubit"
  | "Two Qubit"
  | "Multi Qubit (3+)"
  | "Model"
  | "Measurement Technique"
  | "Experimental"
  | "Fabrication"
  | "Dynamic Decoupling"
  | "Review Article"
  | "Foundational"
  | "Thermometry";

export type Tag =
  | { kind: "General"; value: GeneralTag }
  | { kind: "Substrate Type"; value: SubstrateType }
  | { kind: "Qubit Type"; value: QubitType };

export type MetricUnit =
  | "fidelity"
  | "visibility"
  | "count";

export type RBMetric = {
  fidelity: number;        // 0..1
  unit: "fidelity";
  protocol:
    | "standard"
    | "blind"
  gateSet?: "clifford" | "physicalGate";
  numQubitsInRB?: number;
  gateReported?: string;   // e.g. "CZ", "CNOT" (interleaved RB)
};

export type GateMetric = {
  gate: string;            // "CZ", "CNOT", "iSWAP", "sqrt(iSWAP)", etc.
  fidelity?: number;       // 0..1 if reported
  unit?: 
    | "fidelity"
    | "error"
  protocol?:
    | "interleaved RB"
    | "process tomography"
    | "GST"
    | "Bell-state fidelity"
    | "other";
  durationNs?: number;
};

export type ReadoutMetric = {
  method: ReadoutMethod;         // REQUIRED
  protocol?: ReadoutProtocol;    // inference / estimator
  assignmentFidelity?: number;   // 0..1
  visibility?: number;           // 0..1 (only if explicitly defined)
  unit: 
    | "fidelity"
    | "error";
};

export type ReadoutMethod =
  | "elzerman"        // energy-selective tunneling
  | "psb"             // Pauli spin blockade
  | "reflectometry"   // RF gate / SET reflectometry
  | "dispersive"      // dispersive readout via resonator
  | "other";

export type ReadoutProtocol =
  | "single-shot"   // direct thresholding on one shot
  | "threshold"    // averaged signal, thresholded
  | "MLE"          // maximum-likelihood estimation
  | "other";

export type QubitMetrics = {
  numQubits?: number;

  rb1q?: RBMetric[];
  rb2q?: RBMetric[];

  entanglingGates?: GateMetric[];

  readout?: ReadoutMetric[];
};

export interface LiteratureEntry {
  id: string;
  title: string;
  authors: string[];
  yearPublished: number;
  institutions: string[];
  journal: string;
  articleLink?: string;
  arxivLink?: string;
  reference: string;
  mainResult: string;

  substrateType?: SubstrateType[];
  qubitType?: QubitType[];

  generalTags: GeneralTag[];

  metrics?: QubitMetrics;
}


export type ViewMode = "timeline" | "tags";
export type TagGroupMode = "General" | "Substrate Type" | "Qubit Type";
export type SortKey = "yearDesc" | "yearAsc" | "authorAsc" | "piAsc" | "journalAsc";
export type MatchMode = "any" | "all";

export type FilterState = {
  search: string;

  selectedGeneralTags: GeneralTag[];
  selectedSubstrateTypes: SubstrateType[];
  selectedQubitTypes: QubitType[];

  generalMatchMode: MatchMode;

  yearMin: number | null;
  yearMax: number | null;

  selectedInstitutions: string[];
};


export type AppState = {
  viewMode: ViewMode;
  tagGroupMode: TagGroupMode;
  sortKey: SortKey;

  filters: FilterState;

  selectedEntryId: string | null;
  expandedEntryIds: Set<string>;
};
