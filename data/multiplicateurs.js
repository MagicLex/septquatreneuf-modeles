// Réponse du solde public par instrument, modèle Mésange 2017 (Insee et DG Trésor).
// Source : Bardaji et al., « Le modèle macroéconométrique Mésange : réestimation et
// nouveautés », Insee, document de travail G2017/04, mai 2017, partie 4.1.
//
// solde : part du montant ex ante qui reste sur le solde primaire des APU, à 1, 2, 3, 5
// et 10 ans, pour un choc permanent de 1 point de PIB ex ante (ligne « Solde primaire des
// APU » de chaque tableau, signe rendu positif). pib : écart de PIB en volume, en points,
// pour une relance de 1 point (hausse de dépense ou baisse de prélèvement).
// Variantes à taux d'intérêt réels et taux de change nominaux constants (p. 100, note 72).
// Le modèle est linéaire (p. 100) : une baisse est l'opposé d'une hausse.

export const HORIZONS = [1, 2, 3, 5, 10];

// Multiplicateurs de dépense usuels de la DG Trésor sur les trois premières années (p. 106).
export const MULTIPLICATEURS_USUELS = [0.75, 1, 1];

// Taux de cotisation vieillesse 2026, en % du salaire : total de la circulaire Cnav 2026-23,
// part salariale de service-public.fr F2302 (6,90 % plafonné + 0,40 % déplafonné).
export const TAUX_VIEILLESSE = { total: 17.96, salarie: 6.9 + 0.4, sources: ["cnavTaux2026", "cotisationsSalariales"] };
TAUX_VIEILLESSE.employeur = TAUX_VIEILLESSE.total - TAUX_VIEILLESSE.salarie;

export const INSTRUMENTS = {
  investissementPublic: {
    label: "Investissement public",
    variante: "4.1.1, p. 102",
    solde: [0.49, 0.26, 0.40, 0.70, 0.82],
    pib: [1.31, 1.38, 1.22, 0.93, 0.57],
  },
  depensePublique: {
    label: "Dépense publique (choc composite)",
    variante: "4.1.2, p. 105",
    solde: [0.53, 0.32, 0.35, 0.54, 0.68],
    pib: [0.78, 1.06, 1.03, 0.86, 0.53],
    // Part des prestations sociales en espèces dans le choc composite (p. 105).
    prestationsEspeces: 0.46,
  },
  cotisationsEmployeurs: {
    label: "Cotisations sociales employeurs",
    variante: "4.1.3, p. 107",
    solde: [0.72, 0.42, 0.27, 0.24, 0.17],
    pib: [0.20, 0.55, 0.76, 0.97, 1.29],
  },
  cotisationsSalaries: {
    label: "Cotisations sociales salariés",
    variante: "4.1.4, p. 110",
    solde: [0.73, 0.47, 0.39, 0.38, 0.24],
    pib: [0.38, 0.72, 0.75, 0.77, 1.14],
  },
  tva: {
    label: "TVA",
    variante: "4.1.5, p. 112",
    solde: [0.80, 0.36, 0.28, 0.37, 0.44],
    pib: [0.32, 0.66, 0.72, 0.81, 0.78],
  },
  csg: {
    label: "CSG",
    variante: "4.1.6, p. 115",
    solde: [0.81, 0.50, 0.43, 0.52, 0.54],
    pib: [0.41, 0.84, 0.90, 0.81, 0.80],
  },
  impotRevenu: {
    label: "Impôt sur le revenu",
    variante: "4.1.7, p. 117",
    solde: [0.81, 0.50, 0.42, 0.51, 0.50],
    pib: [0.41, 0.83, 0.88, 0.81, 0.87],
  },
  taxeCarbone: {
    label: "Taxe carbone",
    variante: "4.1.8, p. 120",
    solde: [0.68, 0.15, 0.14, 0.24, 0.28],
    pib: [0.51, 0.80, 0.75, 0.87, 0.86],
  },
  cotisationsVieillesse: {
    label: "Cotisations vieillesse (employeur et salarié)",
    variante: "4.1.3 et 4.1.4, pondérées par les taux vieillesse",
    mix: {
      cotisationsEmployeurs: TAUX_VIEILLESSE.employeur / TAUX_VIEILLESSE.total,
      cotisationsSalaries: TAUX_VIEILLESSE.salarie / TAUX_VIEILLESSE.total,
    },
  },
  // Mésange n'a pas de variante d'impôt sur les sociétés et le taux de marge n'y entre dans
  // aucun comportement (p. 105, note 77) : aucun effet sur l'activité, solde = 1. Le rendement
  // net d'une hausse en est surestimé.
  impotSocietes: {
    label: "Impôt sur les bénéfices des sociétés",
    variante: "aucune variante (p. 105, note 77)",
    solde: [1, 1, 1, 1, 1],
    pib: [0, 0, 0, 0, 0],
  },
};

for (const ins of Object.values(INSTRUMENTS)) {
  if (!ins.mix) continue;
  const parts = Object.entries(ins.mix);
  ins.solde = HORIZONS.map((_, j) => parts.reduce((s, [k, w]) => s + w * INSTRUMENTS[k].solde[j], 0));
  ins.pib = HORIZONS.map((_, j) => parts.reduce((s, [k, w]) => s + w * INSTRUMENTS[k].pib[j], 0));
}

// Bande à 95 % du PIB, choc d'investissement public, bootstrap non paramétrique de 1 000
// simulations : Bourgeois et Favetto, Insee, document de travail 2024-07, tableau 2.
// [point, bas, haut] à 1, 2, 3, 5 et 10 ans.
export const BANDE_PIB = [
  [1.28, 1.26, 1.67],
  [1.29, 1.11, 1.49],
  [1.1, 0.85, 1.17],
  [0.8, 0.56, 0.85],
  [0.47, 0.27, 0.55],
];
