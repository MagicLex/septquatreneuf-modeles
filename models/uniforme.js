// Modèle 2 : multiplicateur unique.
// Un seul multiplicateur pour toutes les dépenses, un autre pour tous les financements.
//
//   ΔPIB     = m · D − m₋ · ρ · F + A
//   recettes = τ · ΔPIB
//   déficit  = D − ρ · F − recettes
//
// D dépenses et baisses d'impôts, F financements, ρ part des financements réalisée,
// m multiplicateur des mesures, m₋ effet négatif des financements, τ retour fiscal,
// A autres effets sur le PIB saisis à la main.

export const DEFAUTS = { mult: 1.2, multNeg: 0.4, retour: 0.45, realisation: 1, autres: 0 };

export function simuler(p, h = DEFAUTS) {
  const { mult, multNeg, retour, realisation, autres } = { ...DEFAUTS, ...h };
  const financements = p.financementsMd * realisation;
  const dPIB = mult * p.depensesMd - multNeg * financements + autres;
  const recettes = retour * dPIB;
  return { dPIB, recettes, financements, deficit: p.depensesMd - financements - recettes };
}

// Déficit en fonction du multiplicateur, à autres hypothèses fixées.
export function courbe(p, h = DEFAUTS, de = 0, a = 2.5, pas = 0.05) {
  const pts = [];
  for (let m = de; m <= a + 1e-9; m += pas) pts.push([m, simuler(p, { ...h, mult: m }).deficit]);
  return pts;
}

// Multiplicateur qui annule le déficit supplémentaire.
export function multiplicateurNeutre(p, h = DEFAUTS) {
  const { multNeg, retour, realisation, autres } = { ...DEFAUTS, ...h };
  const F = p.financementsMd * realisation;
  return ((p.depensesMd - F) / retour + multNeg * F - autres) / p.depensesMd;
}
