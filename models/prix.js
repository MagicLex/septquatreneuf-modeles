// Blocage des prix (NFP) en 2027, Md€ courants contre la loi en vigueur. Données et sources : data/prix.js.
//
//   coût = Σ_k C_k + V_k        C_k : compensation par l'État, nulle (PPL n° 419, art. 2)
//   V_k = TVA_k,2027 · max(0, 1 − p_gel,k / p_2027,k)        TVA perdue sur l'écart de prix, volumes inchangés
// Le blocage dure douze mois (PPL n° 419, art. 1) : fini avant 2027, il vaut 0 en bas et au centre et
// s'applique en haut (règle T de la gate, la même pour le RN).

import { PRODUITS, DONNEES as D } from "../data/prix.js";

export { PRODUITS };

export function tvaPerdue(k) {
  const p = PRODUITS[k];
  const conso2027 = p.conso2025 * D.consommation2026 * D.consommation2027;
  const tva = (conso2027 * p.tva) / (1 + p.tva);
  const p2027 = p.ipcDernier * D.prix2027;
  return { tva: tva / 1000, ecart: Math.max(0, 1 - p.ipcGel / p2027), perte: (tva * Math.max(0, 1 - p.ipcGel / p2027)) / 1000 };
}

export function siEnVigueur() {
  const parProduit = Object.fromEntries(Object.keys(PRODUITS).map((k) => [k, tvaPerdue(k)]));
  return { parProduit, total: Object.values(parProduit).reduce((s, x) => s + x.perte, 0) + D.compensationEtat };
}

// Fin du blocage : mois du gel plus la durée de la PPL, comparée à janvier 2027.
export function finiAvant2027() {
  const [a, m] = D.moisGel.split("-").map(Number);
  return a * 12 + m - 1 + D.dureeMois < 2027 * 12;
}

export function blocage() {
  const h = siEnVigueur().total;
  return finiAvant2027() ? { bas: 0, central: 0, haut: h } : { bas: h, central: h, haut: h };
}
