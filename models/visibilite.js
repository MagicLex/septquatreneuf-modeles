// Rapports VIGINUM qui décrivent un contenu réel amplifié ou instrumentalisé (data/visibilite-cas.json).
// Un rapport compte une fois, sous la classe d'acteur la plus forte qu'il donne (même règle que
// models/desinfo.js) ; « constat » désigne un constat général sans acteur et ne fait pas compter un rapport.

import { readFileSync } from "node:fs";

export const CAS = JSON.parse(readFileSync(new URL("../data/visibilite-cas.json", import.meta.url), "utf8"));
export const ORDRE = ["État", "lié à un État", "étranger, sans État nommé", "privé"];

export function decompte() {
  const parClasse = Object.fromEntries(ORDRE.map((c) => [c, 0]));
  let rapports = 0;
  for (const r of CAS) {
    const classes = r.operations.map((o) => o.classe).filter((c) => ORDRE.includes(c));
    if (!classes.length) continue;
    rapports++;
    parClasse[ORDRE.find((c) => classes.includes(c))]++;
  }
  return { rapports, parClasse, etats: parClasse["État"] + parClasse["lié à un État"] };
}
