// Modèle 1 : solde statique. Aucun effet sur l'activité.
// Déficit supplémentaire = dépenses et baisses d'impôts − financements.

import { FRANCE } from "../data/programmes.js";

export function soldeStatique(p) {
  return p.depensesMd - p.financementsMd;
}

// Milliards par an → euros par habitant et par mois.
export function parHabitantMois(md, population = FRANCE.population) {
  return (md * 1e9) / population / 12;
}

// Milliards par an → euros pour 1 000 € de dépense publique.
export function pour1000Publics(md, depenses = FRANCE.depensesPubliquesMd) {
  return (md / depenses) * 1000;
}

// Ventile 1 000 € de coût brut entre les financements et le reste à financer.
// Arrondi au plus fort reste pour que les cases d'une grille de 100 tombent juste.
export function sur1000(p, filtre = (f) => f.phare) {
  const cible = p.financements.filter(filtre).reduce((s, f) => s + f.md, 0);
  const autres = p.financementsMd - cible;
  const parts = [
    { cle: "cible", euros: (cible / p.depensesMd) * 1000 },
    { cle: "autres", euros: (autres / p.depensesMd) * 1000 },
    { cle: "reste", euros: ((p.depensesMd - p.financementsMd) / p.depensesMd) * 1000 },
  ];
  const brut = parts.map((x) => x.euros / 10);
  const cases = brut.map(Math.floor);
  const ordre = brut.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  const manque = 100 - cases.reduce((s, c) => s + c, 0);
  for (let k = 0; k < manque; k++) cases[ordre[k][1]]++;
  return parts.map((x, i) => ({ ...x, cases: cases[i] }));
}
