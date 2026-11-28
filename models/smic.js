// Gain d'un foyer au Smic à 1 600 € net (NFP), par ménage et temps de travail.
// Lit la grille calculée par OpenFisca-France (openfisca/smic.py, data/smic.js) : revenu disponible
// = salaire net + prime d'activité + RSA + aide au logement + prestations familiales − impôt sur le revenu.

import { SMIC } from "../data/smic.js";

export { SMIC };
export const DEFAUTS = { menage: "seul", quotite: 1 };
export const POSTES = ["salaireNet", "primeActivite", "rsa", "aideLogement", "prestationsFamiliales", "impotRevenu"];

export function cas(h = DEFAUTS) {
  const { menage, quotite } = { ...DEFAUTS, ...h };
  const g = SMIC.grille[menage];
  if (!g) throw new Error(`ménage inconnu : ${menage}`);
  return g.cas.reduce((a, c) => (Math.abs(c.quotite - quotite) < Math.abs(a.quotite - quotite) ? c : a));
}

// Variation mensuelle, en euros, de chaque poste et du revenu disponible.
export function gainMensuel(h = DEFAUTS) {
  const { avant, apres } = cas(h);
  const d = Object.fromEntries([...POSTES, "revenuDisponible"].map((k) => [k, apres[k] - avant[k]]));
  return { ...d, total: d.revenuDisponible };
}
