// Abrogation des lois asile et immigration de 2018 et 2024 (NFP) : effet sur la dépense en 2027, Md€.
//   jours au-delà de 45 = Σ placées · E[(X − 45)+],  X durée de rétention, moyenne m, plafond 90 jours
// Fourchette du coût (une économie est un coût négatif) :
//   haut : 0, le parc est plein (taux d'occupation 92 %) et les places libérées se remplissent
//   central : − coût variable par jour · jours, X exponentielle de moyenne m : E[(X − 45)+] = m · e^(−45/m) (hypothèse 749)
//   bas : − coût direct par jour · jours, borne m / 2 (le maximum de E[(X − 45)+] pour une moyenne m sur [0, 90])
//   article 19 de la loi de 2024 : 0, censuré par le Conseil constitutionnel.
// Le résultat est un coût (négatif : une économie) ; data/programmes.js le reclasse en financement s'il est négatif.

import { ABROGATION as A } from "../data/immigration.js";

const zones = (r) => [r.metropole, r.outreMer];
export const joursRetention = (r = A.retention) => zones(r).reduce((s, z) => s + z.placees * z.dureeMoyenne, 0);
export const joursAuDela = (forme, r = A.retention) =>
  zones(r).reduce((s, z) => s + z.placees * (forme === "borne" ? z.dureeMoyenne / 2 : z.dureeMoyenne * Math.exp(-r.dureeAbrogation / z.dureeMoyenne)), 0);

export function abrogation(r = A.retention) {
  const jours = joursRetention(r);
  const economie = (coutM, forme) => (coutM / jours) * joursAuDela(forme, r) / 1000;
  const retention = { bas: -economie(r.coutDirectM, "borne"), central: -economie(r.coutVariableM, "exponentielle"), haut: 0 };
  const a19 = A.article19.md;
  return { retention, article19: a19, total: { bas: retention.bas + a19, central: retention.central + a19, haut: retention.haut + a19 } };
}
