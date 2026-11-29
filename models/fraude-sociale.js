// Modèle Fraude sociale : ce que les organismes officiels estiment, détectent et recouvrent, branche par branche.
// Aucune estimation n'est refaite à partir des échantillons, dont les données ne sont pas publiques : le modèle
// range les chiffres publiés, vérifie qu'ils se tiennent entre eux (taux × base = montant, à l'arrondi de la source ;
// sommes des tableaux ; variations publiées) et n'additionne jamais deux étiquettes (estimée, détectée, recouvrée, erreurs).

import { TOTAL, TABLEAU_HCFIPS_2024, BRANCHES, CNAF_ESTIMEE, DETECTEE, DETECTEE_TOTAL, RECOUVRE, ERREURS, NOTE_94_NON_UTILISEE, TAUX, NATIONALITE } from "../data/fraude-sociale.js";

const somme = (xs) => xs.reduce((s, x) => s + x, 0);
// Demi-pas d'un nombre publié avec d décimales : 4,6 couvre [4,55 ; 4,65].
const demi = (d) => 0.5 * 10 ** -d;
const intervalle = (x, d) => [x - demi(d), x + demi(d)];
const croise = ([a, b], [c, e]) => Math.max(a, c) <= Math.min(b, e) + 1e-12;

// Taux (en %, d décimales) × base (Md€, dBase décimales) contient-il le montant publié (Md€, dMontant décimales) ?
export function tauxFoisBase(taux, dTaux, base, dBase, montant, dMontant) {
  const [t0, t1] = intervalle(taux, dTaux), [b0, b1] = intervalle(base, dBase);
  const calcule = [(t0 / 100) * b0, (t1 / 100) * b1];
  return { calcule, publie: intervalle(montant, dMontant), ok: croise(calcule, intervalle(montant, dMontant)), central: (taux / 100) * base };
}

// Deux couples (taux, montant) publiés sans leur base : impliquent-ils la même base, à l'arrondi près ?
export function baseImplicite(couples) {
  const bases = couples.map(({ taux, dTaux, md, dMd }) => {
    const [t0, t1] = intervalle(taux, dTaux), [m0, m1] = intervalle(md, dMd);
    return [m0 / (t1 / 100), m1 / (t0 / 100)];
  });
  const commun = [Math.max(...bases.map((b) => b[0])), Math.min(...bases.map((b) => b[1]))];
  return { bases, commun, calcule: commun, ok: commun[0] <= commun[1] };
}

// Variation publiée en % entière (« + 13 % ») : la valeur calculée arrondie la redonne-t-elle ?
export const variation = (avant, apres) => apres / avant - 1;
const arrondiPct = (x) => Math.round(x * 100);

// Dernière année publiée d'une série { année: valeur }.
const derniere = (parAn) => Math.max(...Object.keys(parAn).map(Number));

// Branches pour le graphique de tête : fourchette estimée (Md€), détecté de la dernière année (Md€), deux groupes.
// Dans chaque groupe, tri par la borne haute ou la valeur unique.
export function branches() {
  const detecte = { famille: DETECTEE.famille, maladie: DETECTEE.maladie, vieillesse: DETECTEE.vieillesse };
  const lignes = BRANCHES.map((b) => {
    const d = detecte[b.cle];
    const an = d && derniere(d.parAn);
    return { ...b, max: b.haut ?? b.central, detecte: d ? d.parAn[an] / 1000 : null, anneeDetecte: an ?? null };
  });
  const groupes = ["prestations", "cotisations"].map((g) => ({ groupe: g, lignes: lignes.filter((l) => l.groupe === g).sort((a, b) => b.max - a.max) }));
  return groupes;
}

// Part de la fraude estimée que la Caf détecte, la même année de données (2023) : détecté / borne haute et / borne basse.
export function partDetecteeCaf() {
  const e = BRANCHES.find((b) => b.cle === "famille");
  const d = DETECTEE.famille.parAn[e.annee];
  return { annee: e.annee, detecteM: d, bas: d / (e.haut * 1000), haut: d / (e.bas * 1000) };
}

// Série de la fraude estimée par la Caf, datée par l'année des données.
export const serieCaf = () => CNAF_ESTIMEE.map((x) => ({ ...x }));

// Fraude détectée par branche, une série par branche, de la première année publiée à la dernière.
export function detecteeParBranche() {
  return ["famille", "maladie", "vieillesse"].map((cle) => {
    const d = DETECTEE[cle];
    return { cle, nom: d.nom, pts: Object.entries(d.parAn).map(([a, m]) => [Number(a), m]) };
  });
}

// Variations de la fraude détectée par la Caf, calculées sur la série retenue (2023 : 374,1 M€).
export function croissanceCaf(parAn = DETECTEE.famille.parAn) {
  return { 2023: variation(parAn[2022], parAn[2023]), 2024: variation(parAn[2023], parAn[2024]), 2025: variation(parAn[2024], parAn[2025]), depuis2022: variation(parAn[2022], parAn[2025]) };
}

// Recouvrement : chaque colonne du tableau n° 2 redonne son total (une seule étiquette, R).
export function recouvre() {
  const sommes = RECOUVRE.annees.map((_, j) => somme(RECOUVRE.lignes.map((l) => l.m[j] ?? 0)));
  const i = RECOUVRE.annees.indexOf(2024), d = DETECTEE_TOTAL.parAn[2024];
  return { ...RECOUVRE, sommes, partDetecte2024: RECOUVRE.total[i] / (d * 1000) };
}

// Taux par prestation, profession ou cotisation, en trois groupes triés par la borne haute ou la valeur unique.
export function taux() {
  const max = (l) => l.haut ?? l.central;
  return [
    ["allocations", "Allocations et prestations"],
    ["professionnels", "Professionnels de santé"],
    ["cotisations", "Cotisations"],
  ].map(([g, nom]) => ({ groupe: g, nom, lignes: TAUX.lignes.filter((l) => l.groupe === g).sort((a, b) => max(b) - max(a)) }));
}

export const erreurs = () => ERREURS.map((e) => ({ ...e }));

// Résultats reproduits, chacun avec la valeur publiée, la valeur calculée et le verdict.
export function reproductions() {
  const f = BRANCHES.find((b) => b.cle === "famille"), v = BRANCHES.find((b) => b.cle === "vieillesse"), c = BRANCHES.find((b) => b.cle === "chomage");
  const c18 = CNAF_ESTIMEE.find((x) => x.annee === 2018);
  const ef = ERREURS.find((e) => e.nom.startsWith("Famille")), em = ERREURS.find((e) => e.nom.startsWith("Maladie"));
  const g = croissanceCaf(), dm = DETECTEE.maladie, dv = DETECTEE.vieillesse;
  const subi2024 = dm.total[2024] - dm.evite[2024];
  return [
    { cle: "caf2023bas", nom: "Caf, 2023 : borne basse", ...tauxFoisBase(f.taux.bas, 1, f.base.md, 1, f.bas, 1) },
    { cle: "caf2023haut", nom: "Caf, 2023 : borne haute", ...tauxFoisBase(f.taux.haut, 1, f.base.md, 1, f.haut, 1) },
    { cle: "caf2018", nom: "Caf, 2018 : valeur centrale", ...tauxFoisBase(c18.taux.central, 1, c18.base, 1, c18.central, 2) },
    { cle: "cnav2023", nom: "Cnav, 2023 : 76 M€ et 0,054 % des dépenses", ...tauxFoisBase(v.taux.central, 3, v.base.md, 1, v.central, 3) },
    { cle: "franceTravail2012", nom: "Pôle emploi, 2012 : 184 M€ et 0,8 % des allocations", ...tauxFoisBase(c.taux.central, 1, c.base.md, 0, c.central, 3) },
    { cle: "erreursCaf", nom: "Erreurs Caf, 2025 : une même base pour les deux bornes", ...baseImplicite([{ taux: ef.taux.bas, dTaux: 1, md: ef.md.bas, dMd: 1 }, { taux: ef.taux.haut, dTaux: 1, md: ef.md.haut, dMd: 0 }]) },
    { cle: "erreursCnam", nom: "Erreurs maladie, 2025 : une même base pour les deux bornes", ...baseImplicite([{ taux: em.taux.bas, dTaux: 2, md: em.md.bas, dMd: 1 }, { taux: em.taux.haut, dTaux: 2, md: em.md.haut, dMd: 1 }]) },
    { cle: "hcfips2024", nom: "HCFiPS 2024, tableau n° 1 : somme des lignes", calcule: somme(TABLEAU_HCFIPS_2024.lignes.map((l) => l.md)), publie: TABLEAU_HCFIPS_2024.total, ok: Math.abs(somme(TABLEAU_HCFIPS_2024.lignes.map((l) => l.md)) - TABLEAU_HCFIPS_2024.total) < 0.005 },
    { cle: "cafDetecte2024", nom: "Caf, détecté : + 20 % en 2024", calcule: g[2024], publie: DETECTEE.famille.variations[2024], ok: arrondiPct(g[2024]) === arrondiPct(DETECTEE.famille.variations[2024]) },
    { cle: "cafDetecte2025", nom: "Caf, détecté : + 13 % en 2025", calcule: g[2025], publie: DETECTEE.famille.variations[2025], ok: arrondiPct(g[2025]) === arrondiPct(DETECTEE.famille.variations[2025]) },
    { cle: "cafDepuis2022", nom: "Caf, détecté : « près de 45 % » depuis 2022", calcule: g.depuis2022, publie: DETECTEE.famille.depuis2022, ok: Math.abs(g.depuis2022 - DETECTEE.famille.depuis2022) < 0.01 },
    { cle: "cnamSubi2025", nom: "Maladie, préjudice subi : + 20 % en 2025", calcule: variation(subi2024, dm.parAn[2025]), publie: dm.variation2025, ok: subi2024 === dm.parAn[2024] && arrondiPct(variation(subi2024, dm.parAn[2025])) === arrondiPct(dm.variation2025) },
    { cle: "cnavConstatee2025", nom: "Vieillesse, fraude constatée : + 15,6 % en 2025", calcule: variation(dv.parAn[2024], dv.parAn[2025]), publie: dv.variation2025, ok: Math.abs(variation(dv.parAn[2024], dv.parAn[2025]) - dv.variation2025) < 0.0005 },
    { cle: "recouvre", nom: "HCFiPS 2026, tableau n° 2 : totaux par année", calcule: recouvre().sommes, publie: RECOUVRE.total, ok: recouvre().sommes.every((s, j) => s === RECOUVRE.total[j]) },
    { cle: "partsHcfips", nom: "HCFiPS 2026 : bénéficiaires et professionnels font la part des prestations", calcule: TOTAL.parts.beneficiaires + TOTAL.parts.professionnels, publie: 1 - TOTAL.parts.cotisations, ok: Math.abs(TOTAL.parts.beneficiaires + TOTAL.parts.professionnels + TOTAL.parts.cotisations - 1) < 1e-9 },
  ];
}

// Incohérences des sources, chacune tranchée d'une façon, avec la preuve calculée.
export function incoherences() {
  const dm = DETECTEE.maladie, df = DETECTEE.famille;
  const imprime = { ...df.parAn, 2023: df.imprime2023 };
  const n94 = NOTE_94_NON_UTILISEE;
  return {
    // Cour, exercice 2024, p. 39 : 365 M€ « évités » et 263 M€ « subi ». Le dossier de presse de la Cnam et la hausse de 20 % publiée pour 2025 donnent l'inverse.
    cnam2024: { retenu: { subi: dm.parAn[2024], evite: dm.evite[2024] }, inverse: { subi: dm.evite[2024], evite: dm.parAn[2024] }, hausse2025Retenue: variation(dm.parAn[2024], dm.parAn[2025]), hausse2025Inverse: variation(dm.evite[2024], dm.parAn[2025]) },
    // Dossier de presse de la Cnaf, p. 6 : 759,2 M€ pour 2023, avec une variation imprimée de 6 % que seul 374,1 M€ redonne.
    caf2023: { retenu: df.parAn[2023], imprime: df.imprime2023, variationRetenue: variation(df.parAn[2022], df.parAn[2023]), variationImprime: variation(imprime[2022], imprime[2023]), hausse2024Imprime: variation(imprime[2023], imprime[2024]) },
    // Cour, exercice 2025, note 94 : les euros ne vont pas avec les taux qu'ils accompagnent.
    note94: baseImplicite([{ taux: n94.taux.bas, dTaux: 1, md: n94.md.bas, dMd: 1 }, { taux: n94.taux.haut, dTaux: 1, md: n94.md.haut, dMd: 1 }]),
    // Datation : l'estimation au titre de 2022 est datée « en 2023 » (année de l'enquête) par la Cour, exercice 2024, note 95.
    datation: { anneeDonnees: CNAF_ESTIMEE.map((x) => x.annee) },
  };
}

// Nationalité : la question, le constat, les sources vérifiées. Aucun nombre par nationalité.
export function nationalite() {
  return {
    question: NATIONALITE.question,
    constat: "Aucune source officielle ne publie la fraude sociale, détectée, estimée ou par erreur, selon la nationalité.",
    verifiees: NATIONALITE.verifiees,
    variable: NATIONALITE.variable,
  };
}

const fr = (x, d = 0) => x.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const pc = (x) => `${fr(x * 100)} %`;

// Les deux phrases du verdict : l'estimation du HCFiPS et ses parts, puis le constat sur la nationalité.
export function verdict() {
  const p = TOTAL.parts;
  return {
    total: TOTAL,
    phrases: [
      `Le HCFiPS évalue la fraude sociale à ${fr(TOTAL.md)} Md€ par an (note de ${TOTAL.publie}) : plus de ${pc(p.cotisations)} sur les cotisations, ${pc(p.beneficiaires + p.professionnels)} sur les prestations, dont ${pc(p.beneficiaires)} par les bénéficiaires et ${pc(p.professionnels)} par les professionnels de santé.`,
      `Aucune source officielle ne mesure ${NATIONALITE.question} : ni la Cour des comptes, ni les caisses, ni le HCFiPS ne publient de chiffre de fraude par nationalité.`,
    ],
  };
}
