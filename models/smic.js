// Gain d'un foyer au Smic que vise chaque texte de parti, par ménage et temps de travail.
// Lit la grille calculée par OpenFisca-France (openfisca/smic.py, data/smic.js) : revenu disponible
// = salaire net + prime d'activité + RSA + aide au logement + prestations familiales − impôt sur le revenu.

import { SMIC } from "../data/smic.js";

export { SMIC };
export const NFP_2024 = "NFP:programme2024";
export const DEFAUTS = { menage: "seul", quotite: 1 };
export const POSTES = ["salaireNet", "primeActivite", "rsa", "aideLogement", "prestationsFamiliales", "impotRevenu"];

// Un scénario se nomme toujours : un Smic par défaut ferait passer le chiffre d'un parti pour celui d'un autre.
export function scenario(cle) {
  const s = SMIC.scenarios[cle];
  if (!s) throw new Error(`scénario Smic inconnu : ${cle}`);
  return s;
}

export function cas(cle, h = DEFAUTS) {
  const { menage, quotite } = { ...DEFAUTS, ...h };
  const g = scenario(cle).grille[menage];
  if (!g) throw new Error(`ménage inconnu : ${menage}`);
  return g.cas.reduce((a, c) => (Math.abs(c.quotite - quotite) < Math.abs(a.quotite - quotite) ? c : a));
}

// Variation mensuelle, en euros, de chaque poste et du revenu disponible.
export function gainMensuel(cle, h = DEFAUTS) {
  const { avant, apres } = cas(cle, h);
  const d = Object.fromEntries([...POSTES, "revenuDisponible"].map((k) => [k, apres[k] - avant[k]]));
  return { ...d, total: d.revenuDisponible };
}
