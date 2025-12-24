// data/literatureData.ts
import type { LiteratureEntry } from "@/lib/types";

export const literatureData: LiteratureEntry[] = [
  {
    id: "e1997-kouwenhoven-electron-transport-review",
    title: "Electron Transport in Quantum Dots",
    authors: [
      "Kouwenhoven, L. P.",
      "Marcus, C. M.",
      "McEuen, P. L.",
      "Tarucha, S.",
      "Westervelt, R. M.",
      "Wingreen, N. S.",
    ],
    yearPublished: 1997,
    institutions: [
      "TU Delft",
      "Stanford University",
      "UC Berkeley / Lawrence Berkeley Laboratory",
      "NTT Basic Research Laboratories",
      "Harvard University",
      "NEC Research Institute",
    ],
    journal:
      "Advanced Study Institute on Mesoscopic Electron Transport (Kluwer, 1997) — proceedings",
    articleLink:
      "https://courses.physics.illinois.edu/phys598MN/sp2015/readings/Dots_Review.pdf",
    arxivLink: undefined,
    mainResult:
      "Comprehensive review of experimental and theoretical results on electron transport through semiconductor quantum dots (Coulomb blockade, level quantization, coupled dots, magnetic-field regimes, time-dependent transport) with fabrication/measurement context.",
    reference:
      'in Advanced Study Institute on Mesoscopic Electron Transport (Kluwer, 1997). "Electron Transport in Quantum Dots."',
    generalTags: ["Review Article", "Model"],
  },

{
  id: "e2002-reimann-manninen-electronic-structure-quantum-dots-rmp",
  title: "Electronic structure of quantum dots",
  authors: ["Reimann, S. M.", "Manninen, M."],
  yearPublished: 2002,
  institutions: [
    "Lund Institute of Technology",
    "University of Jyväskylä",
  ],
  journal: "Reviews of Modern Physics",
  articleLink: "https://doi.org/10.1103/RevModPhys.74.1283",
  arxivLink: undefined,
  mainResult:
    "Review of quasi-two-dimensional semiconductor quantum dots, covering experimental probes of shell structure and magnetic-field effects, and theoretical treatments via single-particle models, density-functional theory, and exact diagonalization. Discusses Hund’s-rule magnetization, spin-density-wave states, electron localization, maximum-density droplet formation/edge reconstruction, strong-field regimes, and extensions to rings, deformed dots, and dot molecules.",
  reference:
    'Rev. Mod. Phys. 74, 1283–1342 (2002). "Electronic structure of quantum dots."',
  generalTags: [
    "Review Article",
    "Model",
  ],
},

  {
    id: "e2003-van-der-wiel-double-dot-review",
    title: "Electron transport through double quantum dots",
    authors: [
      "van der Wiel, W. G.",
      "De Franceschi, S.",
      "Elzerman, J. M.",
      "Fujisawa, T.",
      "Tarucha, S.",
      "Kouwenhoven, L. P.",
    ],
    yearPublished: 2003,
    institutions: ["Delft University of Technology"],
    journal: "Reviews of Modern Physics",
    articleLink: "https://doi.org/10.1103/RevModPhys.75.1",
    arxivLink: "https://arxiv.org/abs/cond-mat/0205350",
    mainResult:
      "Comprehensive review of electron transport phenomena in double quantum dots, including Coulomb blockade, charge stability diagrams, coherent tunneling, spin blockade, and the theoretical models used to describe coupled-dot systems.",
    reference:
      'Rev. Mod. Phys. 75, 1–22 (2003). "Electron transport through double quantum dots."',
    generalTags: ["Review Article", "Model"],
  },

  {
    id: "e2007-hanson-spins-review",
    title: "Spins in few-electron quantum dots",
    authors: [
      "Hanson, R.",
      "Kouwenhoven, L. P.",
      "Petta, J. R.",
      "Tarucha, S.",
      "Vandersypen, L. M. K.",
    ],
    yearPublished: 2007,
    institutions: [
      "University of California, Santa Barbara",
      "TU Delft",
      "Princeton University",
      "University of Tokyo",
    ],
    journal: "Reviews of Modern Physics",
    arxivLink: "https://arxiv.org/abs/cond-mat/0610433",
    articleLink:
      "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.79.1217",
    mainResult:
      "Comprehensive review of single-spin physics in semiconductor quantum dots, including initialization, manipulation, readout, relaxation, and decoherence mechanisms, consolidating the experimental and theoretical foundations of spin qubits.",
    reference:
      'Rev. Mod. Phys. 79, 1217–1265 (2007). "Spins in few-electron quantum dots."',
    generalTags: ["Review Article", "Model", "One Qubit", "Readout"],
  },

  {
    id: "e1998-loss-divincenzo-proposal",
    title: "Quantum computation with quantum dots",
    authors: ["Loss, D.", "DiVincenzo, D. P."],
    yearPublished: 1998,
    institutions: ["University of Basel", "IBM Research"],
    journal: "Physical Review A",
    arxivLink: "https://arxiv.org/abs/cond-mat/9701055",
    articleLink:
      "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.57.120",
    mainResult:
      "Proposed the spin-1/2 electron in a semiconductor quantum dot as a qubit and introduced exchange-based two-qubit gates, establishing the conceptual foundation of spin-based quantum computation.",
    reference:
      'Phys. Rev. A 57, 120–126 (1998). "Quantum computation with quantum dots."',
    generalTags: ["Model", "One Qubit", "Two Qubit", "Foundational"],
  },

  {
    id: "e1999-burkard-exchange-coupling",
    title: "Coupled quantum dots as quantum gates",
    authors: ["Burkard, G.", "Loss, D.", "DiVincenzo, D. P."],
    yearPublished: 1999,
    institutions: ["University of Basel"],
    journal: "Physical Review B",
    arxivLink: "https://arxiv.org/abs/cond-mat/9808026",
    articleLink:
      "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.59.2070",
    mainResult:
      "Developed the theoretical framework for exchange coupling between spins in coupled quantum dots, forming the basis for electrically controlled two-qubit gates.",
    reference: "Phys. Rev. B 59, 2070–2078 (1999).",
    generalTags: ["Model", "One Qubit", "Two Qubit", "Foundational"],
  },

  {
    id: "e2013-zwanenburg-silicon-review",
    title: "Silicon quantum electronics",
    authors: [
      "Zwanenburg, F. A.", // prior ref was "et al." so incomplete by design
    ],
    yearPublished: 2013,
    institutions: [
      "Delft University of Technology",
      "University of New South Wales",
      "Princeton University",
      "University of Wisconsin–Madison",
    ],
    journal: "Reviews of Modern Physics",
    arxivLink: "https://arxiv.org/abs/1206.5202",
    articleLink:
      "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.85.961",
    mainResult:
      "Definitive review of quantum dot devices in silicon and SiGe, covering materials, fabrication, charge and spin qubits, readout techniques, and scalability challenges.",
    reference:
      'Rev. Mod. Phys. 85, 961–1019 (2013). "Silicon quantum electronics."',
    generalTags: ["Review Article", "Fabrication", "Model", "Readout"],
    substrateType: ["SiMOS", "SiGe"],
  },

  {
    id: "e2005-elzerman-few-electron-dots-review",
    title: "Semiconductor few-electron quantum dots",
    authors: ["Elzerman, J. M.", "Kouwenhoven, L. P."],
    yearPublished: 2005,
    institutions: ["Delft University of Technology"],
    journal: "NATO Science Series II: Mathematics, Physics and Chemistry (book chapter)",
    articleLink:
      "https://qutech.nl/wp-content/uploads/2019/01/2005__Elzerman2005_Chapter_SemiconductorFew-ElectronQuant.pdf",
    arxivLink: undefined,
    mainResult:
      "Review of the physics of few-electron semiconductor quantum dots, covering charge quantization, spin states, tunnel coupling, transport spectroscopy, and early approaches to spin readout and control in gated nanostructures.",
    reference:
      'in NATO Science Series II: Mathematics, Physics and Chemistry, Vol. 214 (2005). "Semiconductor few-electron quantum dots."',
    generalTags: ["Review Article", "Model", "One Qubit", "Two Qubit"],
  },

  {
    id: "e2017-russ-three-electron-spin-qubits",
    title: "Three-electron spin qubits",
    authors: ["Russ, M.", "Burkard, G."],
    yearPublished: 2017,
    institutions: ["University of Konstanz"],
    journal: "Journal of Physics: Condensed Matter",
    articleLink: "https://doi.org/10.1088/1361-648X/aa761f",
    arxivLink: "https://arxiv.org/abs/1611.09106",
    mainResult:
      "Review of three-electron spin qubit implementations in triple quantum dots (exchange-only and resonant-exchange as main focus), including models, physical realizations, single-qubit control, initialization/readout, and discussion of two-qubit coupling and decoherence mechanisms.",
    reference:
      'J. Phys.: Condens. Matter 29, 393001 (2017). "Three-electron spin qubits."',
    generalTags: ["Review Article", "Model", "One Qubit", "Two Qubit", "Readout"],
    qubitType: ["Exchange Only", "RX"],
  },

  {
    id: "e2023-scarlino-semiconductor-spin-qubits-review",
    title: "Semiconductor spin qubits: A review",
    authors: [
      "Scarlino, F.", // the old reference string didn’t contain full author list reliably
    ],
    yearPublished: 2023,
    institutions: [
      "University of Konstanz",
      "HRL Laboratories",
      "University of Rochester",
      "Princeton University",
      "University of California, Los Angeles",
      "Center for Quantum Science and Engineering, UCLA",
    ],
    journal: "Reviews of Modern Physics",
    articleLink: "https://doi.org/10.1103/RevModPhys.95.025003",
    arxivLink: "https://arxiv.org/abs/2112.08863",
    mainResult:
      "Comprehensive review of semiconductor spin qubits across material platforms, covering single- and two-qubit control, readout mechanisms, noise and decoherence sources, device architectures, and progress toward scalable quantum processors.",
    reference:
      'Rev. Mod. Phys. 95, 025003 (2023). "Semiconductor spin qubits: A review."',
    generalTags: ["Review Article", "Model", "One Qubit", "Two Qubit", "Readout"],
    qubitType: ["Exchange Only", "RX", "Loss-DiVincenzo", "Singlet-Triplet"],
  },

  {
    id: "e2012-maune-coherent-st-oscillations-sige",
    title: "Coherent singlet-triplet oscillations in a silicon-based double quantum dot",
    authors: [
      "Maune, B. M.",
      "Borselli, M. G.",
      "Huang, B.",
      "Ladd, T. D.",
      "Deelman, P. W.",
      "Holabird, K. S.",
      "Kiselev, A. A.",
      "Alvarado-Rodriguez, I.",
      "Ross, R. S.",
      "Schmitz, A. E.",
      "Sokolich, M.",
      "Watson, C. A.",
      "Gyure, M. F.",
      "Hunter, A. T.",
    ],
    yearPublished: 2012,
    institutions: ["HRL Laboratories"],
    journal: "Nature",
    articleLink: "https://doi.org/10.1038/nature10707",
    arxivLink: undefined,
    mainResult:
      "Demonstrates coherent control of a two-electron singlet–triplet qubit in an undoped Si/SiGe double quantum dot, reporting nuclei-induced dephasing time T2* ~ 360 ns along with fast electrical initialization, control, and readout.",
    reference:
      'Nature 481, 344–347 (2012). "Coherent singlet-triplet oscillations in a silicon-based double quantum dot."',
    generalTags: ["Foundational", "One Qubit", "Readout", "Experimental"],
    substrateType: ["SiGe"],
    qubitType: ["Singlet-Triplet"],
  },

  {
    id: "e2015-borselli-undoped-accumulation-sige-dots",
    title: "Undoped accumulation-mode Si/SiGe quantum dots",
    authors: [
      "Borselli, M. G.",
      "Eng, K.",
      "Ross, R. S.",
      "Hazard, T. M.",
      "Huang, B.",
      "Deelman, P. W.",
      "Petta, J. R.",
    ],
    yearPublished: 2015,
    institutions: ["HRL Laboratories"],
    journal: "Nanotechnology",
    articleLink: "https://doi.org/10.1088/0957-4484/26/37/375202",
    arxivLink: "https://arxiv.org/abs/1408.0600",
    mainResult:
      "Demonstrates the fabrication and operation of undoped accumulation-mode Si/SiGe quantum dots, enabling low-disorder confinement without modulation doping and providing a scalable materials platform for spin-based quantum devices.",
    reference:
      'Nanotechnology 26, 375202 (2015). "Undoped accumulation-mode Si/SiGe quantum dots."',
    generalTags: ["Foundational", "Fabrication"],
    substrateType: ["SiGe"],
  },

  {
    id: "e2015-eng-isotopically-enhanced-triple-dot-qubit",
    title: "Isotopically enhanced triple-quantum-dot qubit",
    authors: [
      "Eng, K.",
      "Ladd, T. D.",
      "Smith, A.",
      "Borselli, M. G.",
      "Kiselev, A. A.",
      "Fong, B. H.",
      "Holabird, K. S.",
      "Hazard, T. M.",
      "Huang, B.",
      "Deelman, P. W.",
      "Milosavljevic, I.",
      "Schmitz, A. E.",
      "Ross, R. S.",
      "Gyure, M. F.",
      "Hunter, A. T.",
    ],
    yearPublished: 2015,
    institutions: ["HRL Laboratories"],
    journal: "Science Advances",
    articleLink: "https://doi.org/10.1126/sciadv.1500214",
    arxivLink: undefined,
    mainResult:
      "Demonstrates universal coherent control of a triple-quantum-dot qubit in an isotopically enhanced Si/SiGe heterostructure, using composite (spin-echo–type) pulse sequences and differential charge sensing for single-shot state readout.",
    reference:
      'Sci. Adv. 1, e1500214 (2015). "Isotopically enhanced triple-quantum-dot qubit."',
    generalTags: [
      "Foundational",
      "One Qubit",
      "Readout",
      "Experimental",
      "Dynamic Decoupling",
    ],
    substrateType: ["SiGe"],
    qubitType: ["Exchange Only"],
    metrics: {
      numQubits: undefined,

      rb1q: undefined, // randomized benchmarking discussed as a future capability, not reported here
      rb2q: undefined,

      entanglingGates: undefined, // no two-qubit entangling gate demonstrated in this work

      readout: [
        {
          method: "psb",
          visibility: 0.98, // "zero-field visibility ... is 98 ± 1%" (store central value only)
          unit: "fidelity",
          protocol: "single-shot",
        },
      ],
    },
  },

  {
    id: "e2016-reed-symmetric-operation-charge-noise",
    title: "Reduced Sensitivity to Charge Noise in Semiconductor Spin Qubits via Symmetric Operation",
    authors: [
      "Reed, M. D.",
      "Maune, B. M.",
      "Andrews, R. W.",
      "Borselli, M. G.",
      "Eng, K.",
      "Jura, M. P.",
      "Kiselev, A. A.",
      "Ladd, T. D.",
      "Merkel, S. T.",
      "Milosavljevic, I.",
      "Pritchett, E. J.",
      "Rakher, M. T.",
      "Ross, R. S.",
      "Schmitz, A. E.",
      "Smith, A.",
      "Wright, J. A.",
      "Gyure, M. F.",
      "Hunter, A. T.",
    ],
    yearPublished: 2016,
    institutions: ["HRL Laboratories"],
    journal: "Physical Review Letters",
    articleLink: "https://doi.org/10.1103/PhysRevLett.116.110402",
    arxivLink: "https://arxiv.org/abs/1508.01223",
    mainResult:
      "Demonstrates improved operation of exchange-coupled semiconductor quantum dots by biasing a double dot symmetrically between charge-state anticrossings to reduce sensitivity of exchange operations to charge noise, reducing dephasing by >5× and increasing observable exchange oscillations accordingly.",
    reference:
      'Phys. Rev. Lett. 116, 110402 (2016). "Reduced Sensitivity to Charge Noise in Semiconductor Spin Qubits via Symmetric Operation."',
    generalTags: ["Experimental", "Model"],
  },

  {
    id: "2019-andrews-quantifying-error-leakage-exchange-only-sisige",
    title: "Quantifying error and leakage in an encoded Si/SiGe triple-dot qubit",
    authors: [
      "Reed W. Andrews",
      "Cody Jones",
      "Matthew D. Reed",
      "Aaron M. Jones",
      "Sieu D. Ha",
      "Michael P. Jura",
      "Joseph Kerckhoff",
      "Mark Levendorf",
      "Seán Meenehan",
      "Seth T. Merkel",
      "Aaron Smith",
      "Bo Sun",
      "Aaron J. Weinstein",
      "Matthew T. Rakher",
      "Thaddeus D. Ladd",
      "Matthew G. Borselli",
    ],
    yearPublished: 2019,
    institutions: ["HRL Laboratories"],
    journal: "Nature Nanotechnology",
    articleLink: "https://doi.org/10.1038/s41565-019-0500-4",
    arxivLink: "https://arxiv.org/abs/1812.02693",
    reference:
      '"Quantifying error and leakage in an encoded Si/SiGe triple-dot qubit." Nature Nanotechnology 14, 747–750 (2019).',
    mainResult:
      "Demonstrates high-fidelity exchange-only qubit operation in isotopically enhanced Si/SiGe triple quantum dots using a modified blind randomized benchmarking protocol that estimates both computational and leakage errors; reports average total error 0.35% per unitary operation with ~0.17% from leakage attributed to interactions with substrate nuclear spins.",
    generalTags: ["Foundational", "One Qubit", "Experimental", "Readout"],
    substrateType: ["SiGe"],
    qubitType: ["Exchange Only"],
      metrics: {
        numQubits: 1,

        rb1q: [
          {
            fidelity: 0.9965, // 1 − 0.0035 total error per Clifford
            unit: "fidelity",
            protocol: "blind", // blind RB (leakage-aware)
            gateSet: "clifford",
            numQubitsInRB: 1,
          },
        ],

        // No standard 2Q RB performed
        rb2q: undefined,

        // No two-qubit entangling gates demonstrated in this work
        entanglingGates: undefined,

        readout: [
          {
            method: "psb",
            assignmentFidelity: 0.992,
            unit: "fidelity",
            protocol: "single-shot",
          },
        ],
      },
  },

  {
    id: "2023-weinstein-universal-logic-encoded-spin-qubits-silicon",
    title: "Universal logic with encoded spin qubits in silicon",
    authors: [
      "Aaron J. Weinstein",
      "Matthew D. Reed",
      "Aaron M. Jones",
      "Reed W. Andrews",
      "David Barnes",
      "Jacob Z. Blumoff",
      "Larken E. Euliss",
      "Kevin Eng",
      "Bryan H. Fong",
      "Sieu D. Ha",
      "Daniel R. Hulbert",
      "Clayton A. C. Jackson",
      "Michael Jura",
      "Tyler E. Keating",
      "Joseph Kerckhoff",
      "Andrey A. Kiselev",
      "Justine Matten",
      "Golam Sabbir",
      "Aaron Smith",
      "Jeffrey Wright",
      "Matthew T. Rakher",
      "Thaddeus D. Ladd",
      "Matthew G. Borselli",
    ],
    yearPublished: 2023,
    institutions: ["HRL Laboratories"],
    journal: "Nature",
    articleLink: "https://doi.org/10.1038/s41586-023-05777-3",
    arxivLink: "https://arxiv.org/abs/2202.03605",
    reference:
      '"Universal logic with encoded spin qubits in silicon." Nature 615, 817–823 (2023).',
    mainResult:
      "Demonstrates universal quantum logic using exchange-only encoded spin qubits in a six-dot 28Si/SiGe device, implementing single-qubit gates, CNOT, CZ, SWAP, and leakage-controlled CZ using only voltage-controlled partial swaps. Reports two-qubit interleaved randomized benchmarking fidelities of 96.3% ± 0.7% for encoded CNOT and 99.3% ± 0.5% for encoded SWAP, with dominant errors attributed to residual hyperfine interactions.",
    generalTags: ["Two Qubit", "Experimental", "Fabrication", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Exchange Only"],
    metrics: {
      numQubits: 2,

      rb2q: [
        {
          fidelity: 0.971,
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 2,
        },
      ],

      entanglingGates: [
        { gate: "FW-CNOT", fidelity: 0.963, unit: "fidelity", protocol: "interleaved RB" },
        { gate: "SWAP", fidelity: 0.993, unit: "fidelity", protocol: "interleaved RB" },
        { gate: "LCCZ", fidelity: 0.938, unit: "fidelity", protocol: "interleaved RB" },
      ],
    }
  },

  {
    id: "2018-ladd-silicon-qubits-review",
    title: "Silicon Qubits",
    authors: ["Thaddeus D. Ladd", "Malcolm S. Carroll"],
    yearPublished: 2018,
    institutions: ["HRL Laboratories", "Sandia National Laboratory"],
    journal: "Encyclopedia of Modern Optics II",
    articleLink: "https://doi.org/10.1016/B978-0-12-803581-8.09736-8",
    arxivLink: undefined,
    reference:
      "Silicon Qubits. Encyclopedia of Modern Optics II, Volume 1, Elsevier (2018).",
    mainResult:
      "Comprehensive review of silicon-based qubit platforms, surveying donor, MOS, and Si/SiGe quantum dot implementations; compares charge and spin qubits, multi-spin decoherence-free encodings, and control via ESR, EDSR, and exchange interactions. Analyzes key limitations from charge noise, valley splitting, disorder, and fabrication constraints, and outlines coupling mechanisms including exchange, capacitive, magnetic dipole, and hybrid spin–charge approaches, framing scalability challenges and opportunities for silicon quantum computing.",
    generalTags: ["Review Article", "One Qubit", "Two Qubit", "Fabrication"],
    substrateType: ["SiMOS", "SiGe", "Donor"],
    qubitType: ["Charge", "Singlet-Triplet", "Exchange Only", "Loss-DiVincenzo"],
  },

  {
    id: "2013-shi-coherent-quantum-oscillations-si-charge-qubit",
    title: "Coherent quantum oscillations and echo measurements of a Si charge qubit",
    authors: [
      "Zhan Shi",
      "C. B. Simmons",
      "Daniel R. Ward",
      "J. R. Prance",
      "R. T. Mohr",
      "Teck Seng Koh",
      "John King Gamble",
      "Xian Wu",
      "D. E. Savage",
      "M. G. Lagally",
      "Mark Friesen",
      "S. N. Coppersmith",
      "M. A. Eriksson",
    ],
    yearPublished: 2013,
    institutions: ["University of Wisconsin–Madison"],
    journal: "Physical Review B",
    articleLink: "https://doi.org/10.1103/PhysRevB.88.075416",
    arxivLink: "https://arxiv.org/abs/1208.0519",
    reference:
      '"Coherent quantum oscillations and echo measurements of a Si charge qubit." Phys. Rev. B 88, 075416 (2013).',
    mainResult:
      "Demonstrates fast coherent control of a charge qubit formed in a Si/SiGe double quantum dot, observing Larmor oscillations with inhomogeneous dephasing time T2* ≈ 2.1 ns at the charge degeneracy point and much shorter Ramsey dephasing T2* ≈ 127 ps away from degeneracy due to detuning noise. Implements a charge-echo pulse sequence that extends the coherence time to T2 ≈ 760 ps, showing that low-frequency charge noise dominates dephasing and can be partially refocused.",
    generalTags: ["One Qubit", "Experimental"],
    substrateType: ["SiGe"],
    qubitType: ["Charge"],
  },

  {
    id: "2015-kim-microwave-driven-charge-qubit",
    title: "Microwave-driven coherent operation of a semiconductor quantum dot charge qubit",
    authors: [
      "Dohun Kim",
      "D. R. Ward",
      "C. B. Simmons",
      "John King Gamble",
      "Robin Blume-Kohout",
      "Erik Nielsen",
      "D. E. Savage",
      "M. G. Lagally",
      "Mark Friesen",
      "S. N. Coppersmith",
      "M. A. Eriksson",
    ],
    yearPublished: 2015,
    institutions: ["University of Wisconsin–Madison", "Sandia National Laboratories"],
    journal: "Nature Nanotechnology",
    articleLink: "https://doi.org/10.1038/NNANO.2014.336",
    arxivLink: "https://arxiv.org/abs/1407.7607",
    reference:
      '"Microwave-driven coherent operation of a semiconductor quantum dot charge qubit." Nature Nanotechnology 10, 243–247 (2015).',
    mainResult:
      "Demonstrates fast (>1 GHz) and universal single-qubit control of a semiconductor charge qubit in a Si/SiGe double quantum dot using resonant microwave a.c. driving at the charge-noise sweet spot. Achieves full Bloch-sphere control, reports process fidelities exceeding 86% using both quantum process tomography and gate-set tomography, and shows modest coherence enhancement via Hahn echo (T2* ≈ 1.3 ns, T2,echo ≈ 2.2 ns), establishing microwave control as a viable path for high-speed charge-qubit operations.",
    generalTags: ["One Qubit", "Experimental", "Readout"],
    substrateType: ["SiGe"],
    qubitType: ["Charge"],
  },

  {
    id: "2016-ward-state-conditional-charge-qubit-quadruple-dot",
    title: "State-conditional coherent charge qubit oscillations in a Si/SiGe quadruple quantum dot",
    authors: [
      "Daniel R. Ward",
      "Dohun Kim",
      "Donald E. Savage",
      "Max G. Lagally",
      "Ryan H. Foote",
      "Mark Friesen",
      "Susan N. Coppersmith",
      "Mark A. Eriksson",
    ],
    yearPublished: 2016,
    institutions: [
      "University of Wisconsin–Madison",
      "Sandia National Laboratories",
      "Seoul National University",
    ],
    journal: "npj Quantum Information",
    articleLink: "https://doi.org/10.1038/npjqi.2016.32",
    arxivLink: "https://arxiv.org/abs/1604.07956",
    reference:
      '"State-conditional coherent charge qubit oscillations in a Si/SiGe quadruple quantum dot." npj Quantum Information 2, 16032 (2016).',
    mainResult:
      "Demonstrates fast, state-conditional coherent control of a semiconductor charge qubit using a linear quadruple quantum dot in undoped Si/SiGe. Shows two-axis single-qubit control via Larmor and Ramsey oscillations at ~10–50 GHz and strong capacitive coupling between two double dots, yielding a detuning shift of ≈75 μeV (~18 GHz). Exploits this coupling to realize charge-state-conditional Landau–Zener–Stückelberg interference with a conditional π phase flip time of ~80 ps, establishing a key ingredient for fast two-qubit phase gates in semiconductor quantum dots.",
    generalTags: ["One Qubit", "Two Qubit", "Experimental", "Readout", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Charge"],
  },

  {
    id: "2014-kawakami-electrical-control-long-lived-spin-qubit-sisige",
    title: "Electrical control of a long-lived spin qubit in a Si/SiGe quantum dot",
    authors: [
      "Eiji Kawakami",
      "Pablo Scarlino",
      "Daniel R. Ward",
      "Dohun Kim",
      "Donald E. Savage",
      "Max G. Lagally",
      "Mark Friesen",
      "Susan N. Coppersmith",
      "Mark A. Eriksson",
      "Lieven M. K. Vandersypen",
    ],
    yearPublished: 2014,
    institutions: ["University of Wisconsin–Madison", "Delft University of Technology"],
    journal: "Nature Nanotechnology",
    articleLink: "https://doi.org/10.1038/nnano.2014.153",
    arxivLink: "https://arxiv.org/abs/1404.5402",
    reference:
      '"Electrical control of a long-lived spin qubit in a Si/SiGe quantum dot." Nature Nanotechnology 9, 666–670 (2014).',
    mainResult:
      "Demonstrates electrically driven single-spin control in an isotopically enriched Si/SiGe quantum dot using a micromagnet-induced slanting magnetic field. Achieves fast electric-dipole spin resonance while preserving long coherence, reporting T2* ≈ 1.2 μs and Hahn-echo coherence times exceeding 28 μs, establishing electrical control as compatible with high-coherence silicon spin qubits.",
    generalTags: ["One Qubit", "Experimental", "Readout", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Loss-DiVincenzo"],
    metrics: {
      // Per your rule: if no randomized benchmarking or entanglingGates are reported,
      // leave numQubits undefined.
      numQubits: undefined,

      rb1q: undefined,
      rb2q: undefined,

      entanglingGates: undefined,

      readout: [
        {
          // Paper describes single-shot readout with ~95% fidelity during init/readout stages.
          method: "elzerman",
          assignmentFidelity: 0.87,
          visibility: 0.95,
          unit: "fidelity",
          protocol: "single-shot",
        },
      ],
    },
  },

  {
    id: "2016-takeda-fault-tolerant-addressable-spin-qubit-natural-silicon",
    title: "A fault-tolerant addressable spin qubit in a natural silicon quantum dot",
    authors: [
      "Kenta Takeda",
      "Jun Yoneda",
      "Tomohiro Otsuka",
      "Takashi Nakajima",
      "Matthieu R. Delbecq",
      "Giles Allison",
      "Takumu Honda",
      "Tetsuo Kodera",
      "Shunri Oda",
      "Yusuke Hoshi",
      "Noritaka Usami",
      "Kohei M. Itoh",
      "Seigo Tarucha",
    ],
    yearPublished: 2016,
    institutions: ["RIKEN", "University of Tokyo", "Tokyo Institute of Technology", "Nagoya University"],
    journal: "Science Advances",
    articleLink: "https://doi.org/10.1126/sciadv.1600694",
    arxivLink: "https://arxiv.org/abs/1602.07833",
    reference:
      '"A fault-tolerant addressable spin qubit in a natural silicon quantum dot." Science Advances 2, e1600694 (2016).',
    mainResult:
      "Demonstrates a single-electron spin qubit in natural silicon achieving fault-tolerant single-qubit gate fidelities above 99% using electrically driven spin resonance with a micromagnet. Shows that high-fidelity operation is possible without isotopic purification by operating at a symmetry point that suppresses sensitivity to charge noise.",
    generalTags: ["One Qubit", "Experimental", "Readout", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Loss-DiVincenzo"],
    metrics: {
      // Only single-qubit RB is reported; no 2Q RB or entangling gate
      numQubits: 1,

      rb1q: [
        {
          fidelity: 0.996,          // 99.6%, kept to reported sig figs
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1
        }
      ],

      rb2q: undefined,
      entanglingGates: undefined,

      readout: [
        {
          method: "elzerman",
          unit: "fidelity",
          protocol: "single-shot"
          // Assignment fidelity is discussed qualitatively but not
          // reported as a single explicit number → omitted
        }
      ]
    }
  },

  {
    id: "2017-yoneda-charge-noise-limited-spin-qubit-high-fidelity",
    title: "A quantum-dot spin qubit with coherence limited by charge noise and fidelity higher than 99.9%",
    authors: [
      "Jun Yoneda",
      "Kenta Takeda",
      "Tomohiro Otsuka",
      "Takashi Nakajima",
      "Matthieu R. Delbecq",
      "Giles Allison",
      "Takumu Honda",
      "Tetsuo Kodera",
      "Shunri Oda",
      "Yusuke Hoshi",
      "Noritaka Usami",
      "Kohei M. Itoh",
      "Seigo Tarucha",
    ],
    yearPublished: 2017,
    institutions: ["RIKEN", "University of Tokyo", "Tokyo Institute of Technology", "Nagoya University"],
    journal: "Nature Nanotechnology",
    articleLink: "https://doi.org/10.1038/s41565-017-0014-x",
    arxivLink: "https://arxiv.org/abs/1708.01454",
    reference:
      '"A quantum-dot spin qubit with coherence limited by charge noise and fidelity higher than 99.9%." Nature Nanotechnology 13, 102–106 (2018).',
    mainResult:
      "Realizes a single-electron spin qubit in isotopically enriched Si/SiGe with electrically induced spin–electric coupling engineered via a micromagnet. Identifies 1/f charge noise as the dominant dephasing mechanism and demonstrates average single-qubit gate fidelities exceeding 99.9% using randomized benchmarking, surpassing fault-tolerance thresholds.",
    generalTags: ["One Qubit", "Experimental", "Readout", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Loss-DiVincenzo"],
    metrics: {
      numQubits: 1,

      rb1q: [
        {
          // Standard RB: average single-gate fidelity 99.926 ± 0.002 %
          fidelity: 0.9986,
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1,
        },
        {
          // Interleaved RB: average gate fidelity 99.928 %
          fidelity: 0.9993,
          unit: "fidelity",
          protocol: "standard",
          gateSet: "physicalGate",
          numQubitsInRB: 1,
          gateReported: "single-qubit gates",
        },
      ],

      readout: [
        {
          assignmentFidelity: 0.712,
          unit: "fidelity",
          protocol: "single-shot",
        },
      ],
    },
  },

  {
    id: "2014-wu-two-axis-control-singlet-triplet-qubit",
    title: "Two-axis control of a singlet–triplet qubit with an integrated micromagnet",
    authors: [
      "Xian Wu",
      "D. R. Ward",
      "J. R. Prance",
      "Dohun Kim",
      "John King Gamble",
      "R. T. Mohr",
      "Zhan Shi",
      "D. E. Savage",
      "M. G. Lagally",
      "Mark Friesen",
      "S. N. Coppersmith",
      "M. A. Eriksson",
    ],
    yearPublished: 2014,
    institutions: ["University of Wisconsin–Madison", "Lancaster University"],
    journal: "Proceedings of the National Academy of Sciences (PNAS)",
    articleLink: "https://doi.org/10.1073/pnas.1412230111",
    arxivLink: "https://arxiv.org/abs/1403.0019",
    reference:
      '"Two-axis control of a singlet–triplet qubit with an integrated micromagnet." Proc. Natl. Acad. Sci. U.S.A. 111, 11938–11942 (2014).',
    mainResult:
      "Demonstrates full two-axis control of a singlet–triplet spin qubit in a Si/SiGe double quantum dot by integrating a cobalt micromagnet to generate a stable magnetic-field gradient ΔB between the dots. Enables underdamped S–T− and S–T0 oscillations with rotation rates up to ~14 MHz and extracts inhomogeneous dephasing times up to ~1.7 μs. Shows that the micromagnet substantially increases controllability without measurably increasing decoherence, with T2* limited primarily by charge noise and residual nuclear-spin fluctuations rather than the applied field gradient.",
    generalTags: ["One Qubit", "Experimental", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Singlet-Triplet"],
  },

  {
    id: "2019-xue-benchmarking-gate-fidelities-si-sige-two-qubit",
    title: "Benchmarking gate fidelities in a Si/SiGe two-qubit device",
    authors: [
      "X. Xue",
      "D. M. Ward",
      "E. Kawakami",
      "P. Scarlino",
      "D. R. Ward",
      "M. Veldhorst",
      "D. E. Savage",
      "M. G. Lagally",
      "M. Friesen",
      "S. N. Coppersmith",
      "M. A. Eriksson",
      "L. M. K. Vandersypen",
    ],
    yearPublished: 2019,
    institutions: ["University of Wisconsin–Madison", "QuTech / TU Delft"],
    journal: "Physical Review X",
    articleLink: "https://doi.org/10.1103/PhysRevX.9.021011",
    arxivLink: "https://arxiv.org/abs/1811.04002",
    reference:
      "Benchmarking gate fidelities in a Si/SiGe two-qubit device. Phys. Rev. X 9, 021011 (2019).",
    mainResult:
      "Implements single- and two-qubit randomized benchmarking on a Si/SiGe singlet–triplet qubit device, extracting average single-qubit gate fidelities exceeding 99% and two-qubit gate fidelities around 90%. Separates coherent and incoherent error contributions and identifies charge noise and residual exchange fluctuations as dominant error sources, providing one of the first systematic benchmarking studies of two-qubit operations in silicon spin qubits.",
    generalTags: ["Two Qubit", "Experimental", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Singlet-Triplet"],
    metrics: {
      numQubits: 2,

      rb1q: [
        // Individual single-qubit standard RB (reported as average single-qubit Clifford fidelities)
        { fidelity: 0.9850, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 1 }, // Q1 Fav = 98.50%
        { fidelity: 0.9772, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 1 }, // Q2 Fav = 97.72%
      ],

      rb2q: [
        // Standard two-qubit Clifford RB
        { fidelity: 0.8210, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 2 }, // Fav = 82.10%
      ],

      entanglingGates: [
        // Two-qubit CZ fidelity extracted using interleaved CRB (CZ in true 2Q space)
        { gate: "CZ", fidelity: 0.920, unit: "fidelity", protocol: "interleaved RB" },
      ],

      // No readout metric included: the paper sections shown here normalize/remove initialization/readout errors,
      // and do not report a numeric assignment fidelity or visibility value explicitly.
    },
  },

  {
    id: "2018-watson-programmable-two-qubit-processor-silicon",
    title: "A programmable two-qubit quantum processor in silicon",
    authors: [
      "T. F. Watson",
      "S. G. J. Philips",
      "E. Kawakami",
      "D. R. Ward",
      "P. Scarlino",
      "M. Veldhorst",
      "D. E. Savage",
      "M. G. Lagally",
      "M. Friesen",
      "S. N. Coppersmith",
      "M. A. Eriksson",
      "L. M. K. Vandersypen",
    ],
    yearPublished: 2018,
    institutions: ["QuTech / TU Delft", "University of Wisconsin–Madison"],
    journal: "Nature",
    articleLink: "https://doi.org/10.1038/nature25766",
    arxivLink: "https://arxiv.org/abs/1708.04214",
    reference:
      "A programmable two-qubit quantum processor in silicon. Nature 555, 633–637 (2018).",
    mainResult:
      "Demonstrates a fully programmable two-qubit quantum processor based on singlet–triplet spin qubits in Si/SiGe, implementing arbitrary single-qubit rotations and a tunable two-qubit exchange interaction. Realizes universal control, basic two-qubit algorithms, and Bell-state generation, establishing silicon spin qubits as a viable platform for small-scale programmable quantum processors.",
    generalTags: ["Two Qubit", "Experimental", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Singlet-Triplet"],
    metrics: {
      numQubits: 2, // two single-electron-spin qubits (Q1, Q2)

      rb1q: [
        {
          fidelity: 0.988,
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1,
        },
        {
          fidelity: 0.980,
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1,
        },
      ],

      rb2q: undefined, // no standard (non-interleaved) 2Q RB reported in this paper

      entanglingGates: [
        // Reported as Bell-state *state* fidelities (tomography) using DCZij preparation
        { gate: "DCZ", fidelity: 0.88, unit: "fidelity", protocol: "process tomography"},
        { gate: "DCZ", fidelity: 0.88, unit: "fidelity", protocol: "process tomography"},
        { gate: "DCZ", fidelity: 0.85, unit: "fidelity", protocol: "process tomography"},
        { gate: "DCZ", fidelity: 0.89, unit: "fidelity", protocol: "process tomography"},
      ],

      readout: [
        // average measurement fidelity Fm = (F|0> + F|1>)/2 as reported for tomography configuration
        { assignmentFidelity: 0.73, unit: "fidelity"},
        { assignmentFidelity: 0.81, unit: "fidelity"},
      ],
    },
  },

  {
    id: "2018-zajac-resonantly-driven-cnot-electron-spins",
    title: "Resonantly driven CNOT gate for electron spins",
    authors: [
      "D. M. Zajac",
      "A. J. Sigillito",
      "M. Russ",
      "F. Borjans",
      "J. M. Taylor",
      "G. Burkard",
      "J. R. Petta",
    ],
    yearPublished: 2018,
    institutions: [
      "Princeton University",
      "University of Konstanz",
      "NIST / University of Maryland",
      "University of Tokyo",
    ],
    journal: "Science",
    articleLink: "https://doi.org/10.1126/science.aao5965",
    arxivLink: "https://arxiv.org/abs/1708.03530",
    reference:
      "Resonantly driven CNOT gate for electron spins. Science 359, 439–442 (2018).",
    mainResult:
      "Demonstrates a fast (~200 ns) resonantly driven CNOT gate between two single-electron spin qubits in a Si/SiGe double quantum dot using exchange-controlled conditional ESR. Achieves >99% single-qubit fidelities, generates Bell states with 78% SPAM-corrected fidelity, and operates the CNOT at a symmetric operating point insensitive to first-order charge noise, marking a key milestone for scalable two-qubit logic in silicon.",
    generalTags: ["Two Qubit", "Experimental", "Foundational"],
    substrateType: ["SiGe"],
    qubitType: ["Loss-DiVincenzo"],
    metrics: {
      // Included because RB + entangling-gate result are reported.
      // Loss-DiVincenzo: 1 dot/qubit; this is a double dot -> 2 qubits.
      numQubits: 2,

      rb1q: [
        {
          fidelity: 0.993, // 99.3%
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1,
        },
        {
          fidelity: 0.997, // 99.7%
          unit: "fidelity",
          protocol: "standard",
          gateSet: "clifford",
          numQubitsInRB: 1,
        },
      ],

      // Standard (non-interleaved) 2Q RB is not reported in the main paper.
      rb2q: undefined,

      entanglingGates: [
        {
          gate: "CNOT",
          fidelity: 0.78, // Bell-state fidelity, corrected for SPAM
          unit: "fidelity",
          protocol: "Bell-state fidelity",
          durationNs: 200,
        },
      ],

      readout: undefined,
    },
  },

  {
    id: "2019-jones-spin-blockade-spectroscopy-si-sige",
    title: "Spin-Blockade Spectroscopy of Si/SiGe Quantum Dots",
    authors: [
      "A. M. Jones",
      "E. J. Pritchett",
      "E. H. Chen",
      "T. E. Keating",
      "R. W. Andrews",
      "J. Z. Blumoff",
      "L. A. De Lorenzo",
      "K. Eng",
      "S. D. Ha",
      "A. A. Kiselev",
      "S. M. Meenehan",
      "S. T. Merkel",
      "J. A. Wright",
      "L. F. Edge",
      "R. S. Ross",
      "M. T. Rakher",
      "M. G. Borselli",
      "A. T. Hunter",
    ],
    yearPublished: 2019,
    institutions: ["HRL Laboratories"],
    journal: "Physical Review Applied",
    articleLink: "https://doi.org/10.1103/PhysRevApplied.12.014026",
    arxivLink: "https://arxiv.org/abs/1809.08320",
    reference:
      '"Spin-Blockade Spectroscopy of Si/SiGe Quantum Dots." Phys. Rev. Applied 12, 014026 (2019).',
    mainResult:
      "Introduces an in situ excited-state spectroscopy technique based on single-shot spin-to-charge conversion to directly measure the singlet–triplet energy splitting in Si/SiGe quantum dots. Demonstrated on an accumulation-mode triple quantum dot, the method reliably extracts both large and small splittings and shows that spin blockade can be limited by lateral orbital excitation energies rather than valley splitting, providing a practical diagnostic and optimization tool for singlet–triplet and exchange-based qubit architectures.",
    generalTags: ["Experimental", "Measurement Technique"],
    substrateType: ["SiGe"],
    qubitType: ["Singlet-Triplet"],
  },
  {
  id: "1997-schaffler-high-mobility-si-ge-heterostructures",
  title: "High-mobility Si and Ge structures",
  authors: [
    "F. Schäffler",
  ],
  yearPublished: 1997,
  institutions: [
    "Johannes Kepler University Linz",
  ],
  journal: "Semiconductor Science and Technology",
  articleLink: "https://doi.org/10.1088/0268-1242/12/12/001",
  arxivLink: undefined,
  reference:
    "Schäffler, F. High-mobility Si and Ge structures. Semicond. Sci. Technol. 12, 1515–1549 (1997).",
  mainResult:
    "Comprehensive review of the growth, materials physics, and transport properties of high-mobility silicon and germanium heterostructures, with emphasis on strained-layer Si/SiGe systems. Reviews band structure engineering, modulation doping, interface roughness, alloy disorder, and scattering mechanisms that limit mobility, establishing the materials foundation that later enabled high-quality Si/SiGe quantum wells and gate-defined quantum dots.",
  generalTags: [
    "Review Article",
    "Model",
  ],
  substrateType: ["SiGe", "Ge"],
  qubitType: undefined,
},
{
  id: "e2021-chen-detuning-axis-pulsed-spectroscopy-valley-orbital-sisige",
  title:
    "Detuning Axis Pulsed Spectroscopy of Valley-Orbital States in Si/Si-Ge Quantum Dots",
  authors: [
    "Chen, Edward H.",
    "Raach, Kate",
    "Pan, Andrew",
    "Kiselev, Andrey A.",
    "Acuna, Edwin",
    "Blumoff, Jacob Z.",
    "Brecht, Teresa",
    "Choi, Maxwell D.",
    "Ha, Wonill",
    "Hulbert, Daniel R.",
    "Jura, Michael P.",
    "Keating, Tyler E.",
    "Noah, Ramsey",
    "Sun, Bo",
    "Thomas, Bryan J.",
    "Borselli, Matthew G.",
    "Jackson, C. A. C.",
    "Rakher, Matthew T.",
    "Ross, Richard S.",
  ],
  yearPublished: 2021,
  institutions: ["HRL Laboratories"],
  journal: "Physical Review Applied",
  articleLink: "https://doi.org/10.1103/PhysRevApplied.15.044033",
  arxivLink: "https://arxiv.org/abs/2010.04818",
  mainResult:
    "Introduces “detuning axis pulsed spectroscopy” (DAPS), a baseband-pulsing method to extract excited-state spectra (valley and orbital) in isolated Si/SiGe double quantum dots without requiring rf/microwave spectroscopy or coupling to an electron bath. Uses DAPS to measure dozens of valley excited-state energies across multiple wafers/dots/orbitals, finding valley splittings spanning ~tens of μeV up to ~300 μeV and showing narrower Si quantum wells tend to increase valley splitting, though variations in growth/fabrication can confound the trend.",
  reference:
    'Phys. Rev. Applied 15, 044033 (2021). "Detuning Axis Pulsed Spectroscopy of Valley-Orbital States in Si/Si-Ge Quantum Dots."',
  generalTags: ["Measurement Technique", "Experimental"],
  substrateType: ["SiGe"],
  qubitType: undefined,
},
{
  id: "e2024-acuna-coherent-control-triangular-exchange-only-qubit",
  title: "Coherent control of a triangular exchange-only spin qubit",
  authors: [
    "Acuna, E.",
    "Broz, J. D.",
    "Shyamsundar, K.",
    "Mei, A. B.",
    "Feeney, C. P.",
    "Smetanka, V.",
    "Davis, T.",
    "Lee, K.",
    "Choi, M. D.",
    "Boyd, B.",
    "Suh, J.",
    "Ha, W.",
    "Jennings, C.",
    "Pan, A. S.",
    "Sanchez, D. S.",
    "Reed, M. D.",
    "Petta, J. R.",
  ],
  yearPublished: 2024,
  institutions: ["HRL Laboratories", "University of California, Los Angeles"],
  journal: "Physical Review Applied",
  articleLink: "https://doi.org/10.1103/PhysRevApplied.22.044057",
  arxivLink: "https://arxiv.org/abs/2406.03705",
  reference:
    'Phys. Rev. Applied 22, 044057 (2024). "Coherent control of a triangular exchange-only spin qubit."',
  mainResult:
    "Demonstrates coherent control of a three-electron exchange-only spin qubit in a close-packed triangular Si/SiGe quantum-dot geometry and characterizes performance using blind randomized benchmarking, reporting average single-qubit gate fidelity F = 99.84% along with SPAM fidelity 95.3 ± 0.7% and quantified leakage.",
  substrateType: ["SiGe"],
  qubitType: ["Exchange Only"],
  generalTags: ["One Qubit", "Experimental", "Readout", "Fabrication"],

  metrics: {
    // Exchange-only: 3 dots/qubit → operated as a single encoded qubit (one electron per dot, (1,1,1))
    numQubits: 1,

    rb1q: [
      {
        // Blind randomized benchmarking (BRB), average single-qubit gate fidelity
        fidelity: 0.9984, // 99.84%
        unit: "fidelity",
        protocol: "blind",
        gateSet: "clifford",
        numQubitsInRB: 1,
      },
    ],

    rb2q: undefined,
    entanglingGates: undefined,

    readout: [
      {
        // Reported as “state preparation and measurement fidelity”
        assignmentFidelity: 0.953, // 95.3%
        unit: "fidelity",
        protocol: "single-shot",
      },
    ],
  },
},
{
  id: "2019-sigillito-site-selective-quantum-control-28si-sige-quadruple-dot",
  title:
    "Site-Selective Quantum Control in an Isotopically Enriched 28Si/Si0.7Ge0.3 Quadruple Quantum Dot",
  authors: [
    "Sigillito, A. J.",
    "Loy, J. C.",
    "Zajac, D. M.",
    "Gullans, M. J.",
    "Edge, L. F.",
    "Petta, J. R.",
  ],
  yearPublished: 2019,
  institutions: ["Princeton University", "HRL Laboratories"],
  journal: "Physical Review Applied",
  articleLink: "https://doi.org/10.1103/PhysRevApplied.11.061006",
  arxivLink: "https://arxiv.org/abs/1903.05952",
  reference: 'Phys. Rev. Applied 11, 061006 (2019). "Site-Selective Quantum Control in an Isotopically Enriched 28Si/Si0.7Ge0.3 Quadruple Quantum Dot."',
  mainResult:
    "Demonstrates coherent, site-selective EDSR control of a linear four-spin (quadruple quantum dot) array in isotopically enriched 28Si/SiGe, with tunable interdot tunnel couplings up to tens of GHz and a resonant exchange-enabled CNOT between adjacent spins executed in 270 ns.",

  substrateType: ["SiGe"],
  qubitType: ["Loss-DiVincenzo"],
  generalTags: ["Experimental", "Multi Qubit (3+)"],

  metrics: {
    // 4 dots each operated in the single-electron regime => 4 Loss-DiVincenzo qubits (1 dot/qubit)
    numQubits: 4,

    // No 1Q/2Q randomized benchmarking fidelities are reported in this paper.
    rb1q: undefined,
    rb2q: undefined,

    entanglingGates: [
      {
        gate: "CNOT",
        protocol: "other",
        durationNs: 270,
      },
    ],

    // They discuss readout visibility qualitatively, but do not report a numeric visibility or assignment fidelity value.
    readout: undefined,
  }
},
{
  id: "2022-mills-two-qubit-silicon-processor-operation-fidelity-exceeding-99",
  title: "Two-qubit silicon quantum processor with operation fidelity exceeding 99%",
  authors: [
    "Mills, Adam R.",
    "Guinn, Charles R.",
    "Gullans, Michael J.",
    "Sigillito, Anthony J.",
    "Feldman, Mayer M.",
    "Nielsen, Erik",
    "Petta, Jason R.",
  ],
  yearPublished: 2022,
  institutions: [
    "Princeton University",
    "Joint Center for Quantum Information and Computer Science (NIST/University of Maryland)",
    "Sandia National Laboratories",
  ],
  journal: "Science Advances",
  articleLink: "https://doi.org/10.1126/sciadv.abn5130",
  arxivLink: "https://arxiv.org/abs/2111.11937",
  reference: '"Two-qubit silicon quantum processor with operation fidelity exceeding 99%" Sci. Adv. 8, eabn5130 (2022).',
  mainResult:
    "Demonstrates an integrated two-qubit Si/SiGe spin-qubit processor with low SPAM error (<3%), single-qubit randomized benchmarking fidelities ≈99.5%, and a high-fidelity two-qubit CZ (≈99.81%) characterized via interleaved two-qubit RB, alongside Bell-state tomography with raw fidelities up to 97.5%.",
  substrateType: ["SiGe"],
  qubitType: ["Loss-DiVincenzo"],
  generalTags: ["Experimental", "Readout", "One Qubit", "Two Qubit"],

  metrics: {
    numQubits: 2,

    rb1q: [
      // Single-qubit randomized benchmarking (RB)
      { fidelity: 0.9950, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 1 }, // F1 = 99.50 ± 0.02%
      { fidelity: 0.9948, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 1 }, // F2 = 99.48 ± 0.02%
      // Joint (simultaneous) single-qubit RB in the two-qubit space
      { fidelity: 0.9913, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 2 }, // joint fidelity = 99.13 ± 0.03%
    ],

    // Standard 2Q randomized benchmarking corresponds to the 2Q Clifford reference (non-interleaved).
    rb2q: [
      { fidelity: 0.9321, unit: "fidelity", protocol: "standard", gateSet: "clifford", numQubitsInRB: 2 }, // reference error per Clifford rref = 0.0679 => Fref = 1 - rref = 0.9321
    ],

    // Interleaved values belong under entanglingGates (not rb2q).
    entanglingGates: [
      { gate: "CZ", fidelity: 0.9981, unit: "fidelity", protocol: "interleaved RB", durationNs: 40 }, // FCZ = 99.81 ± 0.17%, CPHASE pulse for 40 ns (CZ realized with virtual Z)
      { gate: "CNOT", fidelity: 0.9862, unit: "fidelity", protocol: "interleaved RB" }, // synthesized CNOT, FCNOT = 98.62 ± 0.16%
    ],

    readout: [
      { assignmentFidelity: 0.981, unit: "fidelity" }, // measurement fidelity M1 = 98.1%
      { assignmentFidelity: 0.998, unit: "fidelity" }, // measurement fidelity M2 = 99.8%
    ],
  },
},
{
  id: "2007-angus-gate-defined-quantum-dots-in-intrinsic-silicon",
  title: "Gate-Defined Quantum Dots in Intrinsic Silicon",
  authors: [
    "Angus, S. J.",
    "Ferguson, A. J.",
    "Dzurak, A. S.",
    "Clark, R. G.",
  ],
  yearPublished: 2007,
  institutions: [
    "Australian Research Council Centre of Excellence for Quantum Computer Technology, University of New South Wales",
  ],
  journal: "Nano Letters",
  articleLink: "https://doi.org/10.1021/nl070949k",
  arxivLink: undefined,
  reference:
    'Nano Lett. 7, 2051–2055 (2007). "Gate-Defined Quantum Dots in Intrinsic Silicon."',
  mainResult:
    "Demonstrates a reproducible silicon MOS gate-stack technique (Al/AlOx multilayer gates) to form single gate-defined quantum dots with in situ tunable tunnel barriers in a narrow-channel MOSFET, showing stable Coulomb blockade over wide gate ranges and excited-state features in bias spectroscopy consistent with quantum confinement (~50 nm-scale dots).",

  substrateType: ["SiMOS"],
  qubitType: undefined,
  generalTags: ["Fabrication", "Experimental", "Foundational"],

  metrics: {
    // Per your rule: if no randomized benchmarking or entanglingGates are reported,
    // set number of qubits to undefined.
    numQubits: undefined,
    rb1q: undefined,
    rb2q: undefined,
    entanglingGates: undefined,
    readout: undefined,
  },
},
{
  id: "1999-simmel-statistics-coulomb-blockade-peak-spacings-silicon-dot",
  title: "Statistics of the Coulomb-blockade peak spacings of a silicon quantum dot",
  authors: [
    "Simmel, F.",
    "Abusch-Magder, D.",
    "Wharam, D. A.",
    "Kastner, M. A.",
    "Kotthaus, J. P.",
  ],
  yearPublished: 1999,
  institutions: [
    "Ludwig-Maximilians-Universität München",
    "Massachusetts Institute of Technology",
    "Universität Tübingen",
  ],
  journal: "Physical Review B",
  articleLink: "https://doi.org/10.1103/PhysRevB.59.10441",
  arxivLink: undefined,
  reference:
    'Phys. Rev. B 59, 10441–10444 (1999). "Statistics of the Coulomb-blockade peak spacings of a silicon quantum dot."',
  mainResult:
    "Experimental study of Coulomb-blockade peak-spacing statistics in a silicon MOS gate-defined quantum dot, showing a unimodal, approximately Gaussian distribution with fluctuations far exceeding random-matrix-theory predictions. The results demonstrate that addition-energy fluctuations scale with the charging energy rather than the single-particle level spacing, highlighting the dominant role of electron–electron interactions in silicon quantum dots.",

  substrateType: ["SiMOS"],
  qubitType: undefined,
  generalTags: [
    "Experimental",
  ],

  metrics: {
    // No qubit operation, benchmarking, or entangling-gate metrics are reported in this work.
    // Per rule: if no randomized benchmarking or entanglingGates are reported,
    // set number of qubits to undefined.
    numQubits: undefined,
    rb1q: undefined,
    rb2q: undefined,
    entanglingGates: undefined,
    readout: undefined,
  },
},
{
  id: "2009-lim-electrostatically-defined-few-electron-double-quantum-dot-silicon",
  title: "Electrostatically Defined Few-Electron Double Quantum Dot in Silicon",
  authors: [
    "Lim, W. H.",
    "Huebl, H.",
    "Willems van Beveren, L. H.",
    "Rubanov, S.",
    "Spizzirri, P. G.",
    "Angus, S. J.",
    "Clark, R. G.",
    "Dzurak, A. S.",
  ],
  yearPublished: 2009,
  institutions: [
    "University of New South Wales",
    "University of Melbourne",
  ],
  journal: "Applied Physics Letters",
  articleLink: "https://doi.org/10.1063/1.3124242",
  arxivLink: "https://arxiv.org/abs/0904.0311",
  reference: "Appl. Phys. Lett. 94, 173502 (2009).",
  mainResult:
    "Demonstrates a reproducible, MOS-compatible silicon double quantum dot operating in the few-electron regime, with fully tunable interdot tunnel coupling and clear observation of honeycomb charge stability diagrams and excited-state resonant tunneling via bias spectroscopy, establishing a scalable platform for silicon spin qubits.",

  substrateType: ["SiMOS"],
  qubitType: undefined,
  generalTags: [
    "Experimental",
    "Fabrication",
  ],

  metrics: {
    // No randomized benchmarking or entangling-gate demonstrations are reported.
    // Per rule: set number of qubits to undefined.
    numQubits: undefined,
    rb1q: undefined,
    rb2q: undefined,
    entanglingGates: undefined,
    readout: undefined,
  },
},
{
  id: "2011-lim-spin-filling-valley-orbit-silicon-dot",
  title: "Spin filling of valley–orbit states in a silicon quantum dot",
  authors: [
    "Lim, W. H.",
    "Yang, C. H.",
    "Zwanenburg, F. A.",
    "Dzurak, A. S.",
  ],
  yearPublished: 2011,
  institutions: [
    "University of New South Wales",
  ],
  journal: "Nanotechnology",
  articleLink: "https://doi.org/10.1088/0957-4484/22/33/335704",
  arxivLink: "https://arxiv.org/abs/1103.2895",
  reference:
    "Nanotechnology 22, 335704 (2011). \"Spin filling of valley–orbit states in a silicon quantum dot.\"",
  mainResult:
    "Demonstrates a low-disorder silicon MOS quantum dot with controlled electron occupancy from N = 0 to 27 and uses magnetospectroscopy to resolve spin filling of valley–orbit states. Extracts a valley–orbit splitting of approximately 0.10 meV from kinks in Coulomb peak evolution with magnetic field, confirming non-degenerate ground states and establishing material viability for silicon spin qubits.",
  generalTags: [
    "Experimental",
  ],
  substrateType: ["SiMOS"],
  qubitType: undefined,
  metrics: {
    numQubits: undefined,
  },
},
{
  id: "2020-leon-coherent-spin-control-spdf-electrons-silicon-quantum-dot",
  title:
    "Coherent spin control of s-, p-, d- and f- electrons in a silicon quantum dot",
  authors: [
    "Leon, R. C. C.",
    "Yang, C. H.",
    "Hwang, J. C. C.",
    "Camirand Lemyre, J.",
    "Tanttu, T.",
    "Huang, W.",
    "Chan, K. W.",
    "Tan, K. Y.",
    "Hudson, F. E.",
    "Itoh, K. M.",
    "Morello, A.",
    "Laucht, A.",
    "Pioro-Ladrière, M.",
    "Saraiva, A.",
    "Dzurak, A. S.",
  ],
  yearPublished: 2020,
  institutions: [
    "University of New South Wales",
    "Université de Sherbrooke",
    "Aalto University",
    "Keio University",
    "Canadian Institute for Advanced Research",
    // “present address” omitted as an institution (paper lists it as present address)
  ],
  journal: "Nature Communications",
  articleLink: "https://doi.org/10.1038/s41467-019-14053-w",
  arxivLink: "https://arxiv.org/abs/1902.01550",
  reference:
    'Nat. Commun. 11, 797 (2020). "Coherent spin control of s-, p-, d- and f- electrons in a silicon quantum dot."',
  mainResult:
    "Demonstrates a low-disorder SiMOS quantum dot with clear shell filling up to 31 electrons (4 shells, with multiplicities from spin and valley), and shows electrically driven spin resonance control of single valence-electron spin qubits at N = 1 (s), 5 (p), 13 (d), and 25 (f). Reports that single-qubit gate fidelities improve at higher shell occupations (p and d shells) alongside faster Rabi control enabled by a micromagnet-driven EDSR approach.",
  generalTags: ["Experimental", "One Qubit"],
  substrateType: ["SiMOS"],
  qubitType: ["Loss-DiVincenzo"],

  metrics: {
    // This paper is single-qubit control on a single-dot spin (valence electron) platform.
    // They discuss RB for s/p/d shells but this PDF excerpt does not contain the exact
    // RB fit numbers (only the summary percentages). Keep only what is explicitly stated here.
    numQubits: 1,

    rb1q: [
      {
        fidelity: 0.985, // “improve from 98.5% to 99.7% and 99.5% …” (s-electron)
        unit: "fidelity",
        protocol: "standard",
        gateSet: "physicalGate",
        numQubitsInRB: 1,
      },
      {
        fidelity: 0.997, // p-electron
        unit: "fidelity",
        protocol: "standard",
        gateSet: "physicalGate",
        numQubitsInRB: 1,
      },
      {
        fidelity: 0.995, // d-electron
        unit: "fidelity",
        protocol: "standard",
        gateSet: "physicalGate",
        numQubitsInRB: 1,
      },
    ],

    rb2q: undefined,
    entanglingGates: undefined,
    readout: undefined
  },
},
{
  id: "2014-veldhorst-addressable-spin-qubit-mos",
  title: "An addressable quantum dot qubit with fault-tolerant control-fidelity",
  authors: [
    "Veldhorst, M.",
    "Yang, C. H.",
    "Hwang, J. C. C.",
    "Huang, W.",
    "Dehollain, J. P.",
    "Muhonen, J. T.",
    "Simmons, S.",
    "Laucht, A.",
    "Hudson, F. E.",
    "Itoh, K. M.",
    "Morello, A.",
    "Dzurak, A. S.",
  ],
  yearPublished: 2014,
  institutions: [
    "University of New South Wales",
    "Centre of Excellence for Quantum Computation and Communication Technology",
  ],
  journal: "Nature Nanotechnology",
  articleLink: "https://doi.org/10.1038/nnano.2014.216",
  arxivLink: "https://arxiv.org/abs/1407.1950",
  reference:
    'Nat. Nanotechnol. 9, 981–985 (2014). "An addressable quantum dot qubit with fault-tolerant control-fidelity."',

  mainResult:
    "Demonstrates a single-electron spin qubit in a SiMOS quantum dot with electrically tunable ESR frequency and fault-tolerant single-qubit gate fidelities exceeding 99.5% measured using standard randomized benchmarking, alongside long coherence times enabled by isotopic enrichment.",

  generalTags: [
    "One Qubit",
    "Experimental",
    "Readout",
    "Foundational",
  ],

  substrateType: ["SiMOS"],
  qubitType: ["Loss-DiVincenzo"], 

  metrics: {
    // Loss–DiVincenzo: 1 dot per qubit
    numQubits: 1,

    rb1q: [
      {
        // Average Clifford fidelity FC = 99.59%
        fidelity: 0.9959,
        unit: "fidelity",
        protocol: "standard",
        gateSet: "clifford",
        numQubitsInRB: 1,
      },
    ],

    // No standard two-qubit randomized benchmarking
    rb2q: undefined,

    // No entangling gates demonstrated
    entanglingGates: undefined,

    readout: [
      {
        // Paper reports measurement fidelity ~92% (treat as assignment fidelity, not "visibility")
        method: "elzerman",
        protocol: "single-shot",
        assignmentFidelity: 0.92,
        unit: "fidelity",
      },
    ],
  },
},
{
  id: "2016-maurand-cmos-silicon-spin-qubit",
  title: "A CMOS silicon spin qubit",
  authors: [
    "Maurand, R.",
    "Jehl, X.",
    "Kotekar-Patil, D.",
    "Corna, A.",
    "Bohuslavskyi, H.",
    "Laviéville, R.",
    "Hutin, L.",
    "Barraud, S.",
    "Vinet, M.",
    "Sanquer, M.",
    "De Franceschi, S.",
  ],
  yearPublished: 2016,
  institutions: [
    "University Grenoble Alpes",
    "CEA, INAC-PHELIQS",
    "CEA, LETI, MINATEC Campus",
  ],
  journal: "Nature Communications",
  articleLink: "https://doi.org/10.1038/ncomms13575",
  arxivLink: "https://arxiv.org/abs/1605.07599",
  reference:
    'Nat. Commun. 7, 13575 (2016). "A CMOS silicon spin qubit."',

  mainResult:
    "Demonstrates a hole spin qubit formed in a CMOS-fabricated p-type silicon transistor (double quantum dot in the channel) with all-electrical two-axis control via gate-driven EDSR, reporting Ramsey dephasing time T2* ≈ 59–60 ns and Hahn-echo coherence time Techo = 245 ± 12 ns.",

  generalTags: ["One Qubit", "Experimental", "Foundational"],

  substrateType: ["SiMOS"],
  qubitType: ["Loss-DiVincenzo"],

  metrics: {
    // Per your rule: if no randomized benchmarking or entanglingGates are reported,
    // set number of qubits to undefined.
    numQubits: 1,

    rb1q: undefined,
    rb2q: undefined,

    entanglingGates: undefined,

    readout: undefined,
  },
}
];
