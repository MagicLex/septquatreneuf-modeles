// Modèle 5 : la France ramenée à un budget de 1 000 € de dépenses par mois.
// Chaque fonction garde sa part réelle de la dépense publique 2024. Les recettes
// gardent leur rapport aux dépenses (51,2 % contre 57,0 % du PIB).

import { FRANCE } from "../data/programmes.js";

export const SUR = 1000;

// Fonctions de dépense en euros sur 1 000, les plus petites regroupées en « Autres ».
export function parts(garder = 5, f = FRANCE) {
  const tri = [...f.fonctions].sort((a, b) => b.md - a.md);
  const total = tri.reduce((s, x) => s + x.md, 0);
  const euros = (md) => (md / total) * SUR;
  const tete = tri.slice(0, garder).map((x) => ({ ...x, euros: euros(x.md) }));
  const queue = tri.slice(garder);
  if (!queue.length) return tete;
  const md = queue.reduce((s, x) => s + x.md, 0);
  return [...tete, { nom: "Autres", detail: queue.map((x) => x.nom.toLowerCase()).join(", "), md, euros: euros(md) }];
}

export function recettes(f = FRANCE) {
  return (f.recettesPctPib / f.depensesPctPib) * SUR;
}

// Milliards par an → euros par mois sur le budget de 1 000 €.
export function versMois(md, f = FRANCE) {
  return (md / f.depensesPubliquesMd) * SUR;
}
