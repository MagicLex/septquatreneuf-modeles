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

// sauf : entités du périmètre gardées publiques ; basPrivatisee : part privatisée en 2027 au bas de fourchette.
export const audiovisuel = (sauf = [], basPrivatisee = D.audiovisuel.partPrivatisee.bas) => {
  const a = D.audiovisuel;
  const base = Object.entries(a.perimetre).filter(([k]) => !sauf.includes(k)).reduce((t, [, x]) => t + x, 0) / 1000;
  return { bas: base * basPrivatisee, central: base * a.partPrivatisee.central, haut: base * a.partPrivatisee.haut };
};

export const mesures = () => ({ rsa: rsa(), ame: ame(), audiovisuel: audiovisuel() });

// Partis d'aujourd'hui (data/partis.js), 2027. Clé « <parti>:<texte>:<mesure> » ; financesPubliques : coût pour les finances
// publiques, une économie en négatif ; md : son centre. Règles de rn-today-design-r1.
// 0 − x et non −x : une borne nulle reste 0, jamais −0.
const cout = (x) => ({ bas: 0 - x.haut, central: 0 - x.central, haut: 0 - x.bas });
export function lignesPartis() {
  const R = D.rn2027;
  const ligne = (mesure, x, extra = {}) => {
    const f = cout(x);
    return { cle: `RN:${R.texte}:${mesure}`, parti: "RN", texte: R.texte, mesure, systeme: f, financesPubliques: f, md: f.central, ...extra };
  };
  return [
    // Même instrument et même règle que la ligne RN de 2024 : mêmes fonctions, mêmes fourchettes.
    ligne("AME remplacée par l'AMU", ame()),
    ligne("Prestations de solidarité réservées après 5 ans de travail", rsa()),
    // G3 : Arte France gardée publique ; « baisse [...], puis privatisation » sans premier pas chiffré, 0 au bas (G8).
    // FranceInfo et les chaînes d'outre-mer sont dans France Télévisions et Radio France, que les données ne séparent pas :
    // le haut surestime l'économie.
    ligne("Privatisation de l'audiovisuel public", audiovisuel(R.audiovisuelSauf, 0), { surestimeHaut: true }),
  ];
}
