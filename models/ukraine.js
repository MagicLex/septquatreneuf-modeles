// Modèle Ukraine : ce que la France donne à l'Ukraine et ce qu'il en coûte au budget.
// Chiffres officiels français d'un côté, comparaison entre pays du Kiel Institute de l'autre :
// aucune valeur KIEL n'entre dans un coût ou un total français.

import { FRANCE } from "../data/programmes.js";
import { BUDGET_2024, REFUGIES, MILITAIRE, HUMANITAIRE, PRETS, UE, KIEL } from "../data/ukraine.js";
import { eurosSur1000 } from "./budget.js";

const somme = (xs) => xs.reduce((s, x) => s + x, 0);

// Euros par habitant pour un montant annuel en Md€.
export const parHabitant = (md, population = FRANCE.population) => (md * 1e9) / population;

// Coût budgétaire 2024 de l'État. La contribution à la FEP est payée sur le budget français
// et hors budget de l'Union : elle n'est comptée qu'ici, jamais aussi dans la part via l'UE.
export function coutBudgetaire() {
  const lignes = Object.values(BUDGET_2024);
  const md = somme(lignes.map((x) => x.md));
  return { md, lignes, sur1000: eurosSur1000(md), parHabitant: parHabitant(md) };
}

// Le poste Ukraine de la page Budget : fonds de soutien et FEP, sans la protection temporaire,
// qui est déjà dans le poste Immigration.
export const posteBudget = () => BUDGET_2024.fondsSoutien.md + BUDGET_2024.fep.md;

export function cumuls() {
  const refugies = somme(Object.values(REFUGIES.parAn)) / 1000;
  const humanitaire = somme(HUMANITAIRE.canaux.map((c) => c.m)) / 1000;
  const prets = somme(PRETS.map((p) => p.m)) / 1000;
  const militaire = MILITAIRE.editions.at(-1);
  // Les deux éditions comparées FEP comprise : la plus ancienne la donne en plus.
  const avecFep = (e) => e.md + (e.fepInclus ? 0 : e.fepJusqua);
  const variation = avecFep(militaire) - avecFep(MILITAIRE.editions[0]);
  return { militaire, refugies, humanitaire, prets, editions: MILITAIRE.editions, variation };
}

// L'aide par type, chacune avec son périmètre : les barres ne s'additionnent pas.
export function types() {
  const k = cumuls();
  return [
    { nom: "Aide militaire", md: k.militaire.md, perimetre: `valeur brute des matériels et engagements FEP, au ${k.militaire.au}` },
    { nom: "Accueil des réfugiés", md: k.refugies, perimetre: "crédits exécutés de la mission Immigration, 2022 à 2025" },
    { nom: "Aide humanitaire", md: k.humanitaire, perimetre: `engagements du ministère des Affaires étrangères, au ${HUMANITAIRE.au}` },
    { nom: "Prêts", md: k.prets, perimetre: "prêts budgétaires de 2022, à rembourser" },
  ];
}

// Part française des dons de la facilité pour l'Ukraine, financés par le budget de l'Union.
// Les prêts (facilité, ERA, prêt de soutien) sont empruntés par l'Union et remboursés par l'Ukraine
// ou par les revenus des avoirs russes immobilisés : ce ne sont pas des coûts.
export function partUE() {
  return { donsFacilite: UE.facilite.dons * UE.cleBudgetUE.part, cle: UE.cleBudgetUE.part, facilite: UE.facilite };
}

const mediane = (xs) => {
  const t = [...xs].sort((a, b) => a - b);
  const m = Math.floor(t.length / 2);
  return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2;
};

// Les n donateurs au plus gros PIB du tableau Kiel : une sélection par la taille, jamais par le résultat.
export function comparaison(n = 20, cle = "pctPib", kiel = KIEL) {
  const pays = [...kiel].sort((a, b) => b.pib2021 - a.pib2021).slice(0, n).sort((a, b) => b[cle] - a[cle]);
  const rang = pays.findIndex((p) => p.pays === "France") + 1;
  const med = mediane(pays.map((p) => p[cle]));
  const france = pays[rang - 1];
  return { pays, rang, n: pays.length, mediane: med, france, ratio: france[cle] / med };
}

export function verdict() {
  const cout = coutBudgetaire();
  return { cout, bilateral: comparaison(20, "pctPib"), avecUE: comparaison(20, "pctPibAvecUE") };
}
