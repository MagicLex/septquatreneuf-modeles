// Économies du RN en 2027, Md€ courants contre la loi en vigueur. Données et sources : data/economiesrn.js.
//
//   RSA = RSA_2027 · f · u            bas u = 0,5 ; haut u = 1 et prime d'activité, ASS à la même part f
//   AME = AME_2027 · (1 − k)          bas : crédits du PLF 2027 et k = 0,8 ; haut : k = 0,5
//   Audiovisuel = Σ avances hors France Médias Monde · φ       φ part privatisée en 2027
// Une dépense d'une année passée est portée en 2027 à part de PIB constante (hypothèse 749).

import { DONNEES as D } from "../data/economiesrn.js";
import { DONNEES as DR } from "../data/retraites.js";
import { fourchette } from "./retraites.js";

const vers2027 = (m, pib) => (m * DR.pib.md2027) / pib;

export function rsa() {
  const r = D.rsa;
  const base = (m) => vers2027(m, D.pib2023) / 1000;
  const f = (u) => base(r.depenses2023) * r.partHorsUE * u;
  const autres = Object.values(r.autres2023).reduce((s, m) => s + base(m), 0) * r.partHorsUE;
  return { bas: f(r.sansCinqAns.bas), central: f(r.sansCinqAns.central), haut: f(r.sansCinqAns.haut) + autres * r.sansCinqAns.haut };
}

export const ame2027 = () => vers2027(D.ame.droitCommun2025, DR.pib.md2025);
export const ame = () =>
  fourchette(({ depense, k }) => (depense * (1 - k)) / 1000, {
    depense: { bas: D.ame.credits2027, central: ame2027(), haut: ame2027() },
    k: D.ame.partGardee,
  });

export const audiovisuel = () => {
  const a = D.audiovisuel;
  const base = Object.values(a.perimetre).reduce((t, x) => t + x, 0) / 1000;
  return { bas: base * a.partPrivatisee.bas, central: base * a.partPrivatisee.central, haut: base * a.partPrivatisee.haut };
};

export const mesures = () => ({ rsa: rsa(), ame: ame(), audiovisuel: audiovisuel() });
