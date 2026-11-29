// Hausse du point d'indice que retient chaque scénario Smic pour 2027 (design smic-partis) : écrit data/smic-points.json,
// que lit openfisca/smic.py. Le point d'un texte qui l'indexe sur l'inflation vaut (1 + hausse) × F − 1, F le facteur
// d'indexation de 2027 au haut de la fourchette, seul point où le terme public du Smic compte. Lancer depuis modeles/ :
//   node scripts/smic-points.js

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { facteurIndexation } from "../models/fonctionpublique.js";
import { INDEXATION } from "../data/fonctionpublique.js";

const RACINE = new URL("..", import.meta.url);
export const SORTIE = fileURLToPath(new URL("data/smic-points.json", RACINE));

export function points() {
  const { scenarios } = JSON.parse(readFileSync(new URL("data/smic-entrees.json", RACINE), "utf8"));
  const facteur = facteurIndexation("haut", INDEXATION.premiereHausse2027);
  return Object.fromEntries(Object.entries(scenarios).filter(([, s]) => s.haussePoint).map(([cle, s]) => {
    const { hausse, indexation, source } = s.haussePoint;
    const valeur = indexation ? (1 + hausse) * facteur - 1 : hausse;
    return [cle, { hausse, indexation, facteur: indexation ? facteur : null, valeur, source }];
  }));
}

export const texte = () => `${JSON.stringify(points(), null, 2)}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(SORTIE, texte());
