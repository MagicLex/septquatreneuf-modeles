// Modèle 6 : coût des mesures fiscales et sociales, Md€ de 2027.
// Les chiffres viennent de openfisca/chiffrer.py (OpenFisca-France épinglé), écrits dans data/fiscalite.json.
import { readFileSync } from "node:fs";

const lire = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url)));
export const FISCALITE = lire("../data/fiscalite.json");
export const ENTREES = lire("../data/fiscalite-entrees.json");
export const MESURES = FISCALITE.mesures;
