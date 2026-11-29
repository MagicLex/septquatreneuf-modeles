// Modèle fraude fiscale : ce que la statistique publique mesure de la fraude au sommet, et ce qu'elle ne mesure pas.
// Aucun total n'est construit : chaque chiffre garde sa classe (data/fraudefiscale.js) et sa population.

import { CONTROLE, PAR_IMPOT, TVA, TVA_COMMISSION, IS, DNVSF, STDR, PARTS, NON_PUBLIES, SEUIL } from "../data/fraudefiscale.js";
import { OFFSHORE } from "../data/offshore-series.js";

const somme = (xs) => xs.reduce((s, x) => s + x, 0);
const annees = (o) => Object.keys(o).map(Number).sort((a, b) => a - b);

// Droits et pénalités mis en recouvrement (« notifiés »), et encaissé, par année, tous contribuables.
// Le notifié ne compte ni les crédits d'impôt bloqués ni les régularisations STDR à part : il les contient comme la source.
export function controleParAn(c = CONTROLE) {
  return annees(c.droitsNets).map((a) => ({
    annee: a,
    droitsNets: c.droitsNets[a],
    penalites: c.penalites[a],
    notifie: c.droitsNets[a] + c.penalites[a],
    encaisse: c.encaisse[a],
    creditsNonRembourses: c.creditsNonRembourses[a],
    stdr: c.stdr[a] ?? 0,
  }));
}

// Contrôle de reproduction du tableau 1 de la Cour : droits rectifiés = droits nets + crédits non remboursés ;
// résultats totaux = droits rectifiés + pénalités. Écart maximal, en Md€.
export function controleTableau1(c = CONTROLE) {
  const ecarts = annees(c.publies.resultats).flatMap((a) => [
    Math.abs(c.droitsNets[a] + c.creditsNonRembourses[a] - c.publies.droitsRectifies[a]),
    Math.abs(c.publies.droitsRectifies[a] + c.penalites[a] - c.publies.resultats[a]),
  ]);
  return Math.max(...ecarts);
}

// Part encaissée du notifié, par année.
export const partEncaissee = () => controleParAn().map((x) => ({ annee: x.annee, part: x.encaisse / x.notifie }));

// Droits nets rappelés par impôt, une année, tous contribuables, triés.
export function parImpot(annee = annees(PAR_IMPOT.totalPublie).at(-1)) {
  return PAR_IMPOT.impots.map((i) => ({ cle: i.cle, nom: i.nom, md: i.parAn[annee] })).sort((a, b) => b.md - a.md).map((x) => ({ ...x, annee }));
}

// Manque à gagner de TVA d'une année : centre et intervalle à 95 % publiés (haut = bas + erreur).
export function tva(annee = 2019) {
  const x = TVA.parAn[annee];
  return { annee, centre: x.centre, bas: x.bas, haut: x.bas + x.erreur, provisoire: !!x.provisoire };
}
export const tvaSerie = () => annees(TVA.parAn).map(tva);

// Écart de TVA de la Commission, rebâti : TVA théorique moins TVA encaissée, en Md€ et en % de la TVA théorique.
export function tvaCommission(annee = Math.max(...annees(TVA_COMMISSION.parAn))) {
  const x = TVA_COMMISSION.parAn[annee];
  return { annee, md: (x.theorique - x.encaisse) / 1000, pct: ((x.theorique - x.encaisse) / x.theorique) * 100, mdPublie: x.ecartPublie / 1000, pctPublie: x.pctPublie };
}

// Manque à gagner d'IS : fourchette publiée pour la période, estimation de l'année.
export const is = (annee = 2019) => ({ annee, centre: IS.parAn[annee], bas: IS.fourchette.bas, haut: IS.fourchette.haut, de: IS.fourchette.de, a: IS.fourchette.a });

// DNVSF : résultats financiers par année, Md€, rebâtis comme droits nets + pénalités.
export function dnvsf() {
  return annees(DNVSF.droitsNets).map((a) => ({ annee: a, md: (DNVSF.droitsNets[a] + DNVSF.penalites[a]) / 1e9, publie: DNVSF.resultatsPublies[a] / 1e9 }));
}

// STDR : concentration des avoirs régularisés (tableau 8) et recettes par impôt (tableau 12), rebâties.
export function stdr() {
  // Les tranches du tableau 8 font 27 604 dossiers, son total publié 27 634 : la Cour rapporte ses parts au total publié.
  const t = STDR.tranches, lignes = somme(t.map((x) => x.dossiers)), dossiers = STDR.totalPublie.dossiers, avoirs = somme(t.map((x) => x.avoirs));
  const haut = t.filter((x) => x.auDessusDuMillion), cinq = t.at(-1);
  const recettes = STDR.recettes.map((r) => ({ nom: r.nom, m: somme(Object.values(r.parAn)) })).sort((a, b) => b.m - a.m);
  const parAn = annees(STDR.recettes[0].parAn).map((a) => ({ annee: a, m: somme(STDR.recettes.map((r) => r.parAn[a])) }));
  return {
    dossiers, lignes, avoirsMd: avoirs / 1e9,
    plusDuMillion: { partDossiers: somme(haut.map((x) => x.dossiers)) / dossiers, partAvoirs: somme(haut.map((x) => x.avoirs)) / avoirs },
    plusDe5M: { partDossiers: cinq.dossiers / dossiers, partAvoirs: cinq.avoirs / avoirs, dossiers: cinq.dossiers },
    recettes, parAn, totalRecettes: somme(recettes.map((r) => r.m)),
  };
}

// Richesse financière offshore des ménages français, % du PIB : rebâtie comme somme des quatre centres / PIB en dollars.
export function offshore(o = OFFSHORE.france) {
  return annees(o).map((a) => {
    const x = o[a], total = x.suisse + x.europe + x.ameriques + x.asie;
    return { annee: a, total, totalPublie: x.total, pctPib: (total / x.pib) * 100, pctPibPublie: x.pctPib };
  });
}

// Les lignes du graphique de tête : la dernière année publiée de chaque chiffre officiel, sa population et sa classe.
// Les classes ne s'additionnent pas ; les impôts sans estimation ont une ligne « non publié ».
export function tete() {
  const c = controleParAn().at(-1), t = tva(), i = is(), d = dnvsf().at(-1);
  return [
    { cle: "notifie", nom: `Notifié, ${c.annee}`, population: "tous contribuables", classe: "detectee", valeur: c.notifie },
    { cle: "encaisse", nom: `Encaissé, ${c.annee}`, population: "tous contribuables", classe: "detectee", valeur: c.encaisse },
    { cle: "tva", nom: `TVA, manque à gagner ${t.annee}`, population: "entreprises", classe: "evaluee", valeur: t.centre, bas: t.bas, haut: t.haut },
    { cle: "is", nom: `IS, manque à gagner ${i.de} à ${i.a}`, population: "sociétés", classe: "evaluee", valeur: i.centre, bas: i.bas, haut: i.haut },
    { cle: "dnvsf", nom: `DNVSF, redressé en ${d.annee}`, population: "plus hauts patrimoines", classe: "detectee", valeur: d.md },
    ...NON_PUBLIES.courts.map((nom) => ({ cle: "np", nom, population: "tous contribuables", classe: "nonPublie", valeur: null })),
  ];
}

export const parts = () => PARTS;
export { SEUIL };

export function verdict() {
  const c = controleParAn(), z = c.at(-1);
  return { dernier: z, premier: c[0], tva: tva(), is: is(), dnvsf: dnvsf().at(-1), stdr: stdr(), offshore: offshore().at(-1) };
}
