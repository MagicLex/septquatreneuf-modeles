// Modèle 6 : coût des mesures fiscales et sociales, Md€ de 2027.
// Les chiffres viennent de openfisca/chiffrer.py (OpenFisca-France épinglé), écrits dans data/fiscalite.js.
import { FISCALITE, ENTREES } from "../data/fiscalite.js";

export { FISCALITE, ENTREES };
export const MESURES = FISCALITE.mesures;
