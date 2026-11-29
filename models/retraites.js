// Modèle 6 : coût des mesures de retraite en 2027, Md€ de 2027, contre la loi en vigueur
// (réforme de 2023 suspendue par la LFSS 2026). Données et sources : data/retraites.js.
//
// Coût pour le système de retraite (tous régimes obligatoires, prestations moins cotisations retraite) :
//   R23  = rendement des mesures d'âge 2023 − mesures d'accompagnement − suspension
//   R10  = (g62 + g67) · PIB · (1 + h)        effets Drees de 2010, h : régimes hors du champ Drees
//   RN   = s · (R23 + (g62 + gD) · PIB · (1 + h)) + (1 − s) · R23, haut + D_haut (durée à 160 trimestres),
//          centre et haut + D_autres (168 trimestres pour les autres)
//   NFP  = R23 + R10 + MiCo + Aspa + RSA + D_NFP (160 trimestres ; bas 0, centre un an · Δq / 4, haut un trimestre · Δq)
//   MiCo = N · max(0, cible − pension) · 12   cible : Smic NFP de 1 600 € net, en brut
//   Aspa = Σ bénéficiaires · max(0, seuil · uc − plafond) · 12
//   RSA  = nouveaux retraités · part passée au RSA · trimestres · (Mico / 172) · 12
//   Indexation = M · [Π(1 + w_t) / Π(r_t) − 1], r_t revalorisation légale
//   Cotisations = Δt / 100 · (B_2025 + MSA_2025) · (1 + w_26) · (1 + w_27) · a · (1 − θ · τ_w)
//     a part encaissée après allègements, θ part passée sur les salaires, τ_w prélèvements hors retraite
// Coût pour les finances publiques, mesures d'âge seulement :
//   F = A − ω · A + Δemploi · salaire · taux de prélèvements hors retraite
//
// Une entrée incertaine est un triplet { bas, central, haut }. La fourchette d'une mesure est le
// minimum et le maximum de la formule sur tous les coins de ses entrées.

import { DONNEES as D } from "../data/retraites.js";

const v = (x, k) => (typeof x === "number" ? x : x[k]);

export function fourchette(f, entrees) {
  const cles = Object.keys(entrees).filter((k) => typeof entrees[k] !== "number");
  const pick = (choix) => Object.fromEntries(Object.entries(entrees).map(([k, x]) => [k, v(x, choix[k] ?? "central")]));
  const central = f(pick({}));
  let bas = central;
  let haut = central;
  for (let m = 0; m < 1 << cles.length; m++) {
    const r = f(pick(Object.fromEntries(cles.map((k, i) => [k, m & (1 << i) ? "haut" : "bas"]))));
    bas = Math.min(bas, r);
    haut = Math.max(haut, r);
  }
  return { bas, central, haut };
}

const PIB = D.pib.md2027;
const interp2027 = (p) => p[2020] + ((p[2030] - p[2020]) * (D.annee - 2020)) / 10;
// Euros de 2025 portés en 2027 par la revalorisation légale.
const revalo25a27 = (r27) => D.revalorisation[2026] * r27;

// Réforme de 2023 : coût de son abrogation en 2027, au-delà de la suspension déjà votée.
export function accompagnement2027() {
  const { accompagnement2026: a26, accompagnement2030: a30 } = D.reforme2023;
  const c = a26 + (a30 - a26) / 4;
  return { bas: a26, central: c, haut: c };
}
export const r23 = () =>
  fourchette(({ rendement, accomp }) => rendement - accomp - D.suspension.md, {
    rendement: D.reforme2023.rendement2027,
    accomp: accompagnement2027(),
  });

// Réforme de 2010 : effets Drees interpolés en 2027, étendus aux régimes hors champ.
export const r10 = (mesures = ["age62", "age67"]) =>
  fourchette(({ h }) => mesures.reduce((s, m) => s + interp2027(D.reforme2010[m]), 0) * (PIB / 100) * (1 + h), {
    h: D.reforme2010.horsChamp,
  });

// RN : 60 ans et 40 annuités pour qui a commencé avant 20 ans ; 62 ans et 42 annuités pour les autres
// (sans date dans le programme : appliqué en 2027, borne haute ; « autres = false » donne la borne basse).
export const abrogationRN = (autres = true) =>
  fourchette(({ s, a23, h }) => s * (a23 + r10(["age62", "duree2014"]).central / (1 + D.reforme2010.horsChamp.central) * (1 + h)) + (autres ? (1 - s) * a23 : 0), {
    s: D.carrieresLongues.partAvant20,
    a23: r23(),
    h: D.reforme2010.horsChamp,
  });

// Durée requise ramenée à 160 trimestres : haut de fourchette RN seulement (data/retraites.js, dureeRN).
// D_haut = (Δq / 4) · c27 · p, dépenses seules ; F_D = D_haut · (1 + C / A). ω = 0 : une durée n'est pas l'âge de 60 à 62 ans
// qu'évalue le chiffre de 2010 ; avec ω, il est publié en sensibilité.
export function dureeRNHaut() {
  const d = D.dureeRN;
  const p = D.revalorisation[2025] * D.revalorisation[2026] * D.revalorisation[2027].haut;
  const systeme = ((d.trimestresLoi - d.trimestresRN) / 4) * d.depenses2027Md2024.haut * p;
  return { systeme, financesPubliques: systeme * (1 + d.cour2035.C / d.cour2035.A), sensibiliteOmega: systeme * (1 - D.autresDepenses.part + d.cour2035.C / d.cour2035.A) };
}

// Durée requise réduite de Δq trimestres pour une part des départs (data/retraites.js, courTrimestre), pour chaque parti :
// D = part · Δq · c27 · p, c27 effet d'un trimestre sur le solde du système ; finances publiques F = D · (1 + C / (A + B)),
// ω = 0 comme pour D_haut. Sensibilité : F avec ω, les autres dépenses sociales évitées de la réforme de 2010.
// Δq et c27 peuvent être des triplets ; c27 vaut par défaut la lecture d'un trimestre.
export function effetDuree(dq, part, c27 = D.courTrimestre.solde2027Md2024) {
  const { A, B, C } = D.dureeRN.cour2035;
  const entrees = { dq, part, c: c27, r27: D.revalorisation[2027] };
  const sys = (x) => x.part * x.dq * x.c * D.revalorisation[2025] * D.revalorisation[2026] * x.r27;
  return {
    systeme: fourchette(sys, entrees),
    financesPubliques: fourchette((x) => sys(x) * (1 + C / (A + B)), entrees),
    sensibiliteOmega: fourchette((x) => sys(x) * (1 - x.omega + C / (A + B)), { ...entrees, omega: D.autresDepenses.part }),
  };
}

// Un trimestre lu sur la simulation d'un an de la Cour : dépenses 2027 (graphique 33) portées au solde par (A + B) / A
// (tableau 7), divisées par 4. Plus bas que la lecture d'un trimestre : la Cour trouve l'effet un peu moins que linéaire.
export function trimestreSurUnAn() {
  const { A, B } = D.dureeRN.cour2035;
  return (D.dureeRN.depenses2027Md2024.central * (A + B)) / A / 4;
}

// NFP, 40 annuités : de 169 ou 170 à 160 trimestres pour tous. Bas : Δq = 0 (durée renvoyée à une conférence par le
// programme) ; centre : simulation d'un an mise à l'échelle Δq / 4 ; haut : un trimestre fois Δq.
export function dureeNFP() {
  const d = D.dureeNFP;
  const q = Object.values(d.trimestres2014).map((x) => x - d.trimestresNFP);
  const c = D.courTrimestre.solde2027Md2024;
  return effetDuree({ bas: 0, central: Math.min(...q), haut: Math.max(...q) }, 1, { bas: c.bas, central: trimestreSurUnAn(), haut: c.haut });
}

// RN, « 42 annuités pour les autres » : de 169 à 168 trimestres pour la part 1 − s, au centre et au haut de fourchette.
export function dureeAutres() {
  const s = D.carrieresLongues.partAvant20;
  return effetDuree(D.dureeAutres.trimestresLoi - D.dureeAutres.trimestresRN, { bas: 1 - s.haut, central: 1 - s.central, haut: 1 - s.bas });
}

// Minimum contributif porté au Smic NFP (règle R3 : le Smic du programme, 1 600 € nets).
export const cibleMico = (taux = D.prelevementsRetraites.taux.central) => D.smicNFP.net / (1 - taux);
export const mico = () =>
  fourchette(({ pension, taux, r27 }) => (D.mico.beneficiairesCarriereComplete * Math.max(0, cibleMico(taux) - pension * revalo25a27(r27)) * 12) / 1e9, {
    pension: D.mico.pensionTotale2025,
    taux: D.prelevementsRetraites.taux,
    r27: D.revalorisation[2027],
  });

// Minimum vieillesse porté au seuil de pauvreté.
export const aspa = () =>
  fourchette(({ seuil, r27 }) => (D.aspa.groupes.reduce((s, g) => s + g.n * Math.max(0, seuil * g.uc - g.plafond2026 * r27), 0) * 12) / 1e9, {
    seuil: D.aspa.seuilPauvrete2027,
    r27: D.revalorisation[2027],
  });

// Périodes de RSA comptées comme trimestres, pour les pensions liquidées en 2027.
export const rsa = () =>
  fourchette(({ trimestres, r27 }) => (D.rsa.nouveauxRetraites * D.rsa.partPasseeAuRSA * trimestres * ((D.mico.base2025 * revalo25a27(r27)) / 172) * 12) / 1e9, {
    trimestres: D.rsa.trimestres,
    r27: D.revalorisation[2027],
  });

// Indexation sur les salaires au lieu de la revalorisation légale, de 2025 à 2027.
export const effetSmicNFP = () => D.salaires.elasticiteSmic * (D.smicNFP.net / D.salaires.smicLoi2027 - 1);
export function ecartIndexation(salaires, revalo) {
  return salaires.reduce((p, x) => p * (1 + x), 1) / revalo.reduce((p, x) => p * x, 1) - 1;
}
const salaires = (w27) => [D.salaires.smpt2025, D.salaires.smpt2026, w27 + effetSmicNFP()];
const revalos = (r27) => [D.revalorisation[2025], D.revalorisation[2026], r27];
export const indexation = () =>
  fourchette(({ masse, w27, r27 }) => masse * ecartIndexation(salaires(w27), revalos(r27)), {
    masse: D.indexation.masse2027,
    w27: D.salaires.smpt2027,
    r27: D.revalorisation[2027],
  });
// Somme des coûts annuels 2025, 2026 et 2027 : la forme du chiffre Montaigne.
export function cumulIndexation() {
  const w = salaires(D.salaires.smpt2027.central);
  const r = revalos(D.revalorisation[2027].central);
  return [2025, 2026, 2027].reduce((t, an, i) => t + D.indexation.masseParAnnee[an] * ecartIndexation(w.slice(0, i + 1), r.slice(0, i + 1)), 0);
}

// Cotisation vieillesse patronale déplafonnée relevée de Δt points en 2027.
const masse2027 = (masse2025, w27) => masse2025 * (1 + D.salaires.smpt2026) * (1 + w27);
export const cotisations = () =>
  fourchette(({ points, msa, w27, a, theta, tw }) => (points / 100) * masse2027(D.cotisations.masse2025 + msa, w27) * a * (1 - theta * tw), {
    points: D.cotisations.points2027,
    msa: D.cotisations.msa2025,
    w27: D.salaires.smpt2027,
    a: D.cotisations.partEncaissee,
    theta: D.cotisations.passageSalaires,
    tw: D.prelevementsHorsRetraite.taux,
  });
// Contrôle de reproduction : un point sur la masse Urssaf 2014, face à la valeur publiée par la CCSS.
export const pointDeplafonne = (masse) => masse / 100;

// Du coût pour le système de retraite au coût pour les finances publiques (mesures d'âge) : prélèvements perdus sur
// l'emploi des 60 et 61 ans (évaluation ex post de 2010). Principe 11 : ni ω (document de travail) ni l'emploi de 2023
// (étude d'impact, ex ante) n'entrent dans la fourchette ; chacun est publié en sensibilité.
const prelevementsPerdus = (e, taux) => (e * D.salaires.smptNiveau2027 * taux) / 1e9;
export const financesPubliques = (age, emploi) =>
  fourchette(({ a, e, taux }) => a + prelevementsPerdus(e, taux), { a: age, e: emploi, taux: D.prelevementsHorsRetraite.taux });

const somme = (...xs) => ({ bas: xs.reduce((t, x) => t + x.bas, 0), central: xs.reduce((t, x) => t + x.central, 0), haut: xs.reduce((t, x) => t + x.haut, 0) });
const fois = (x, k) => ({ bas: x.bas * k, central: x.central * k, haut: x.haut * k });

// Emploi perdu en 2027 : étude d'impact pour 2023, au prorata du coût restant après suspension.
const emploi23 = () => fois(D.emploi.reforme2023, r23().central / D.reforme2023.rendement2027.central);

// Les trois lignes de data/programmes.js. md = coût pour les finances publiques.
export function mesures() {
  const s = D.carrieresLongues.partAvant20.central;
  const e23 = emploi23();
  const e10 = D.emploi.reforme2010age62;

  const rn = abrogationRN();
  const rnBas = abrogationRN(false);
  const fpRN = financesPubliques(rn, fois(e10, s));
  const fpRNbas = financesPubliques(rnBas, fois(e10, s));
  const duree = dureeRNHaut();
  const autres = dureeAutres();

  const age = somme(r23(), r10());
  const fpAge = financesPubliques(age, e10);
  // Sensibilités hors fourchette, au centre : ω sur la part 2010 (60 à 62 ans), emploi de 2023 en plus.
  const tauxC = D.prelevementsHorsRetraite.taux.central;
  const sensibilites = (r10c, e23c) => ({ omega: -D.autresDepenses.part * r10c, emploi2023: prelevementsPerdus(e23c, tauxC) });
  const t = { mico: mico(), aspa: aspa(), rsa: rsa() };
  const dNFP = dureeNFP();

  return {
    RN: {
      poste: "Abrogation de la réforme des retraites",
      systeme: { bas: rnBas.bas, central: rn.central + autres.systeme.central, haut: rn.haut + duree.systeme + autres.systeme.haut },
      financesPubliques: { bas: fpRNbas.bas, central: fpRN.central + autres.financesPubliques.central, haut: fpRN.haut + duree.financesPubliques + autres.financesPubliques.haut },
      composantes: { r23: r23(), r10: r10(["age62", "duree2014"]), dureeHaut: duree, dureeAutres: autres },
      sensibilites: sensibilites(s * r10(["age62", "duree2014"]).central, e23.central),
    },
    NFP: {
      poste: "Retraite à 60 ans et minimum contributif",
      systeme: somme(age, t.mico, t.aspa, t.rsa, dNFP.systeme),
      financesPubliques: somme(fpAge, t.mico, t.aspa, t.rsa, dNFP.financesPubliques),
      composantes: { r23: r23(), r10: r10(), age, fpAge, ...t, duree: dNFP },
      sensibilites: sensibilites(r10().central, e23.central),
    },
    NFPindexation: {
      poste: "Indexation des pensions sur les salaires",
      systeme: indexation(),
      financesPubliques: indexation(),
      cumul2025a2027: cumulIndexation(),
    },
    NFPcotisations: {
      poste: "Cotisation vieillesse patronale +0,25 pt par an",
      systeme: cotisations(),
      financesPubliques: cotisations(),
    },
  };
}
