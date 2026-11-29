// Immigration et asile : ce que les programmes changent, mesuré contre la dépense de l'État.
//   flagués(p)       = Σ postes de p marqués immigration (économies du côté financements, coûts du côté dépenses)
//   couverture       = flagués / dépense de l'État identifiée (cœur : mission IAI + AME ; large : DPT)
//   partDroitCommun  = Σ mesures Montaigne portant sur les prestations de droit commun / Σ mesures Montaigne
//   par habitant     = demandeurs / population au 1er janvier × 100 000
//   Md€              = % du PIB × PIB de la dernière année publiée / 100

import { PROGRAMMES } from "../data/programmes.js";
import { TRANSVERSAUX } from "../data/themes.js";
import { ASILE_UE, DEPENSE_2025, DEPENSE_PAR_AN, OCDE, ETUDES_FR, PIB, MONTAIGNE_RN } from "../data/immigration.js";
import { APU } from "../data/apu-series.js";

export const POUR = 100_000;

const somme = (xs, f = (x) => x) => xs.reduce((s, x) => s + f(x), 0);

const POSTE = TRANSVERSAUX.find((t) => t.nom === "Immigration et asile");
export const COEUR = POSTE.md;
export const LARGE = POSTE.large.md;

// Postes marqués immigration d'un programme. sens : +1 coût ajouté, -1 économie à trouver.
export function flagues(p) {
  const lignes = [
    ...p.depenses.filter((x) => x.immigration).map((x) => ({ ...x, sens: 1 })),
    ...p.financements.filter((x) => x.immigration).map((x) => ({ ...x, sens: -1 })),
  ];
  const md = somme(lignes, (x) => x.md);
  const net = somme(lignes, (x) => x.sens * x.md);
  return {
    lignes,
    md,
    net,
    sens: net < 0 ? "economies" : "couts",
    sources: [...new Set(lignes.map((x) => (x.modele ? "749" : "Montaigne")))],
    couverture: { coeur: md / COEUR, large: md / LARGE },
  };
}

export const programmes = (P = PROGRAMMES) => Object.fromEntries(Object.entries(P).map(([k, p]) => [k, flagues(p)]));

export function partDroitCommun(m = MONTAIGNE_RN) {
  const total = somme(m.mesures, (x) => x.md);
  return { total, droitCommun: somme(m.mesures.filter((x) => x.droitCommun), (x) => x.md), part: somme(m.mesures.filter((x) => x.droitCommun), (x) => x.md) / total };
}

// Postes de la mission et de l'AME d'une année, le reste de la mission (soutien, autres lignes de l'asile) en « Autres ».
export function postesCoeur(d = DEPENSE_2025) {
  const md = (e) => e / 1e9;
  const postes = d.postes.map((x) => ({ ...x, md: md(x.euros) }));
  const total = md(d.mission.total) + postes.find((x) => /AME/.test(x.nom)).md;
  const reste = total - somme(postes, (x) => x.md);
  return [...postes.sort((a, b) => b.md - a.md), { nom: "Autres", detail: "soutien, accueil des demandeurs, autres lignes de la mission", md: reste }];
}

export const versMd = (pctPib, pib = PIB) => (pctPib * pib.md) / 100;

// Mission et AME chaque année, Md€, et sur 1 000 € de toute la dépense publique de la même année (Insee, tableau 3.201).
export function depenseParAn(d = DEPENSE_PAR_AN) {
  return Object.entries(d).map(([a, x]) => {
    const md = (x.mission + x.ame) / 1e9;
    return { annee: Number(a), missionMd: x.mission / 1e9, ameMd: x.ame / 1e9, md, sur1000: (md / APU.depenses[a]) * 1000, sources: x.sources };
  });
}

export function ocde(o = OCDE) {
  return ["A", "B", "C2"].map((k) => ({ cle: k, pct: o[k], md: versMd(o[k]) }));
}

export const etudesFr = (e = ETUDES_FR) => ({ bas: versMd(e.bas), haut: versMd(e.haut), pctBas: e.bas, pctHaut: e.haut });

export function asileUE(a = ASILE_UE) {
  const taux = (x) => (x.demandeurs / x.population) * POUR;
  const pays = a.pays.map((x) => ({ ...x, parHabitant: taux(x), premieresParHabitant: (x.premieres / x.population) * POUR })).sort((x, y) => y.parHabitant - x.parHabitant);
  return { pays, ue27: { ...a.ue27, parHabitant: taux(a.ue27) }, rangFrance: pays.findIndex((x) => x.code === "FR") + 1 };
}
