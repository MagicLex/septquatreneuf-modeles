// Modèle 4 : gain d'un foyer à la baisse de TVA sur l'énergie (taux normal vers taux réduit, data/fiscalite.json).
// Les budgets saisis sont TTC au taux de 20 %. La répercussion mesure la part
// de la baisse de taxe qui atteint vraiment le prix payé.

import { MESURES } from "./fiscalite.js";

const { tauxAvant, tauxApres } = MESURES.tvaEnergie;
export const DEFAUTS = { carburant: 150, energie: 150, repercussion: 1, tauxAvant, tauxApres };

export function gainMensuel(h = DEFAUTS) {
  const { carburant, energie, repercussion, tauxAvant, tauxApres } = { ...DEFAUTS, ...h };
  const ttc = carburant + energie;
  const baisse = 1 - (1 + tauxApres) / (1 + tauxAvant);
  return ttc * baisse * repercussion;
}
