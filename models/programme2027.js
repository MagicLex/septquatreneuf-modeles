// Programme 2027 d'un parti d'aujourd'hui, chiffré par les modèles de 749 : les lignes de chaque modèle pour ce parti,
// rangées comme les programmes de 2024 (data/programmes.js) pour le même gabarit d'article et la même simulation.
// md : coût pour les finances publiques en 2027 ; une économie ou une recette passe dans financements, en positif.
// Fourchette du solde : toutes les lignes à leur borne basse, puis toutes à leur borne haute. Les bornes d'une ligne
// sont des lectures du texte, pas des tirages : la somme des bornes est la plus large que ces lectures permettent.

import { lignesPartis as lignesRetraites } from "./retraites.js";
import { lignesPartis as lignesFonctionPublique } from "./fonctionpublique.js";
import { lignesPartis as lignesEconomies } from "./economiesrn.js";
import { lignesPartis as lignesResiduels } from "./residuels.js";
import { FISCALITE, ENTREES as ENTREES_FISC } from "../data/fiscalite.js";
import { SMIC, NFP_2024 } from "./smic.js";
import { NON_CHIFFREES_2027, LIBELLES_FISCAUX_HORS, PARAMETRES_FISCAUX_HORS, PARAMETRES_HORS, SUJET_2027 } from "../data/lignes2027.js";

// Fiscalité : un montant est une recette, sauf les prestations, les baisses d'impôt et la suppression de la CVAE
// (coûts). Une recette négative sur toute sa fourchette est une perte de recette, donc un coût.
export const COUTS_FISCAUX = new Set(["lfiAah", "psAah", "ecologistesAah", "cvae", "modemTvaTauxReduit", "part2eEnfant", "demiPartVeuves",
  "dutreil", "tvaEnergie", "rnTvaEssentiels", "rnIrMoins30", "rnSuccessionsImmobilier", "rnSoignantsCumul"]);
// Une économie de dépense, ni coût ni recette.
export const ECONOMIES_FISCALES = new Set(["afFrancais"]);

// Instrument Mésange (data/multiplicateurs.js) : celui de la ligne de 2024 du même instrument (data/programmes.js).
const CAT_FISCALE = {
  ir14Tranches: "impotRevenu", isfClimat: "impotRevenu", finFlatTax: "impotRevenu", lfiSuccessions: "impotRevenu",
  lfiAah: "depensePublique", psAah: "depensePublique", ecologistesAah: "depensePublique", cvae: "cotisationsEmployeurs",
  psSuccessions: "impotRevenu", psCsgRfr: "csg", ecologistesCotisationPss: "cotisationsVieillesse", partageValeur: "cotisationsEmployeurs",
  heuresSup: "cotisationsSalaries", ecologistesIsf: "impotRevenu", ecologistesSuccessions: "impotRevenu", ecologistesIr60: "impotRevenu",
  ecologistesCvae: "cotisationsEmployeurs", ecologistesCsgPoint: "csg", modemIrGel: "impotRevenu", modemTvaTauxReduit: "tva",
  part2eEnfant: "impotRevenu", demiPartVeuves: "impotRevenu", afFrancais: "depensePublique", dutreil: "impotRevenu", tvaEnergie: "tva",
  rnTvaEssentiels: "tva", rnIrMoins30: "impotRevenu", rnSuccessionsImmobilier: "impotRevenu", rnSoignantsCumul: "impotRevenu",
};
const CAT_MODELE = { retraites: "depensePublique", fonctionpublique: "depensePublique", economiesrn: "depensePublique", residuels: "depensePublique", smic: "cotisationsEmployeurs" };

// Smic : un scénario par texte de parti (models/smic.js), coût pour les finances publiques, négatif pour une recette nette.
function lignesSmic(parti) {
  return Object.entries(SMIC.scenarios).filter(([cle]) => cle !== NFP_2024 && cle.startsWith(`${parti}:`)).map(([cle, x]) => {
    const H = x.financesPubliques.hypotheses;
    const mesure = x.cible.net ? `Smic à ${x.cible.net.toLocaleString("fr-FR")} € net` : `Smic à ${x.cible.brut.toLocaleString("fr-FR")} € brut`;
    return { cle: `${cle}:smic`, modele: "smic", mesure, bas: H.bas.cout, central: H.central.cout, haut: H.haut.cout, md: H.central.cout, cat: CAT_MODELE.smic };
  });
}

const bornes = (x) => ({ bas: x.bas ?? x.central, central: x.central, haut: x.haut ?? x.central });

function lignesFiscales(parti) {
  return ENTREES_FISC.partis.lignes.filter((l) => l.cle.startsWith(`${parti}:`)).map((l) => {
    if (!l.mesure) return { cle: l.cle, modele: "fiscalite", mesure: LIBELLES_FISCAUX_HORS[l.cle.split(":")[2]], md: null, raison: l.hors };
    const m = bornes(FISCALITE.mesures[l.mesure]);
    const cout = COUTS_FISCAUX.has(l.mesure) || m.haut < 0;
    const signe = COUTS_FISCAUX.has(l.mesure) ? 1 : -1;
    const [bas, haut] = [signe * m.bas, signe * m.haut].sort((a, b) => a - b);
    if (!CAT_FISCALE[l.mesure]) throw new Error(`instrument absent pour ${l.mesure}`);
    return { cle: l.cle, modele: "fiscalite", mesure: l.poste, bas, central: signe * m.central, haut, md: signe * m.central, cat: CAT_FISCALE[l.mesure], cout };
  });
}

// Toutes les lignes d'un parti, chiffrées ou non, au format commun.
export function lignes2027(parti) {
  const commun = (modele, l) => {
    const r = l.financesPubliques ?? l;
    return { cle: l.cle, modele, mesure: l.mesure, md: l.md, raison: l.raison, ...(l.md == null ? {} : { ...bornes(r), cat: CAT_MODELE[modele] }) };
  };
  return [
    ...lignesRetraites().filter((l) => l.parti === parti).map((l) => commun("retraites", l)),
    ...lignesFonctionPublique().filter((l) => l.parti === parti).map((l) => commun("fonctionpublique", l)),
    ...lignesEconomies().filter((l) => l.parti === parti).map((l) => commun("economiesrn", l)),
    ...lignesResiduels().filter((l) => l.parti === parti).map((l) => commun("residuels", l)),
    ...lignesFiscales(parti),
    ...lignesSmic(parti),
  ];
}

// Identité d'une ligne, clé de SUJET_2027.
export const idLigne = (l) => (l.modele === "fiscalite" ? `fiscalite:${l.cle.split(":")[2]}` : `${l.modele}:${l.mesure}`);

// Une ligne hors modèle d'un modèle : paramètre donné ou non (PARAMETRES_FISCAUX_HORS, PARAMETRES_HORS) ; non classée sinon.
function mesurableHors(l) {
  const m = l.modele === "fiscalite" ? PARAMETRES_FISCAUX_HORS[l.cle.split(":")[2]] : PARAMETRES_HORS[idLigne(l)];
  if (m === undefined) return {};
  return typeof m === "object" ? { parametre: true, passage: m.passage } : { parametre: false, passage: "aucun paramètre dans le texte", manque: m };
}

// Solde par rubrique (clé de SUJETS), en somme des bornes comme le solde ; "hors" reçoit les lignes chiffrées sans rubrique,
// de sorte que la somme des rubriques et de "hors" égale le solde.
function rubriques(chiffrees) {
  const r = {};
  for (const l of chiffrees) {
    const k = SUJET_2027[idLigne(l)] ?? "hors";
    r[k] ??= { bas: 0, central: 0, haut: 0, n: 0 };
    r[k].bas += l.bas; r[k].central += l.md; r[k].haut += l.haut; r[k].n++;
  }
  return r;
}

export function programme2027(parti) {
  const L = lignes2027(parti);
  const chiffrees = L.filter((l) => l.md != null);
  const poste = (l, s) => ({ poste: l.mesure, md: s * l.md, bas: s * (s > 0 ? l.bas : l.haut), haut: s * (s > 0 ? l.haut : l.bas), cat: l.cat, modele: l.modele, cle: l.cle, sujet: SUJET_2027[idLigne(l)] });
  const depenses = chiffrees.filter((l) => l.md > 0).map((l) => poste(l, 1));
  const financements = chiffrees.filter((l) => l.md <= 0).map((l) => poste(l, -1));
  const somme = (k) => chiffrees.reduce((s, l) => s + l[k], 0);
  const nonChiffrees = [
    ...L.filter((l) => l.md == null).map((l) => ({ mesure: l.mesure, modele: l.modele, raison: l.raison, sujet: SUJET_2027[idLigne(l)], ...mesurableHors(l) })),
    ...(NON_CHIFFREES_2027[parti] ?? []).map((l) => ({ ...l, sujet: SUJET_2027[`nonChiffree:${l.mesure}`] })),
  ];
  return {
    court: parti,
    annee: 2027,
    depenses,
    financements,
    depensesMd: depenses.reduce((s, x) => s + x.md, 0),
    financementsMd: financements.reduce((s, x) => s + x.md, 0),
    solde: { bas: somme("bas"), central: somme("md"), haut: somme("haut") },
    rubriques: rubriques(chiffrees),
    nonChiffrees,
    couverture: { chiffrees: chiffrees.length, total: chiffrees.length + nonChiffrees.length },
    // Entonnoir (PHILOSOPHY, « Measured share shown ») : mesures, dont mesurables par les textes du parti, dont chiffrées.
    // Une mesure chiffrée est mesurable. Un compte, pas une somme en euros.
    entonnoir: (() => {
      // null tant qu'une mesure du parti n'est pas classée : la page ne montre pas un entonnoir incomplet.
      if (nonChiffrees.some((x) => typeof x.parametre !== "boolean")) return null;
      const mesurables = chiffrees.length + nonChiffrees.filter((x) => x.parametre).length;
      return { mesures: chiffrees.length + nonChiffrees.length, mesurables, chiffrees: chiffrees.length };
    })(),
  };
}
