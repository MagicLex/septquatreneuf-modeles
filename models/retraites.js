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
export const abrogationRN = (autres = true, mesures2010 = ["age62", "duree2014"]) =>
  fourchette(({ s, a23, h }) => s * (a23 + r10(mesures2010).central / (1 + D.reforme2010.horsChamp.central) * (1 + h)) + (autres ? (1 - s) * a23 : 0), {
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

// Minimum contributif porté à une cible nette (règle R3 : la cible du programme ; NFP, son Smic de 1 600 € nets).
export const cibleMico = (taux = D.prelevementsRetraites.taux.central, net = D.smicNFP.net) => net / (1 - taux);
export const mico = (cibleNet = D.smicNFP.net) =>
  fourchette(({ pension, taux, r27, net }) => (D.mico.beneficiairesCarriereComplete * Math.max(0, cibleMico(taux, net) - pension * revalo25a27(r27)) * 12) / 1e9, {
    pension: D.mico.pensionTotale2025,
    taux: D.prelevementsRetraites.taux,
    r27: D.revalorisation[2027],
    net: cibleNet,
  });

// Minimum vieillesse porté à un seuil mensuel : par défaut le seuil de pauvreté, le couple à 1,5 unité de consommation ;
// un texte qui fixe le montant du couple le donne en euros par mois pour le couple.
export const aspa = (seul = D.aspa.seuilPauvrete2027, couple = null) =>
  fourchette(({ seuil, coupleTexte, r27 }) => (D.aspa.groupes.reduce((s, g) => s + g.n * Math.max(0, (g.nom === "couple" && coupleTexte != null ? coupleTexte : seuil * g.uc) - g.plafond2026 * r27), 0) * 12) / 1e9, {
    seuil: seul,
    r27: D.revalorisation[2027],
    ...(couple == null ? {} : { coupleTexte: couple }),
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

// Revalorisation des pensions de base en 2027 fixée par un texte (MoDem, coefficient 1) au lieu de la règle légale.
export const revalorisation2027 = (r) =>
  fourchette(({ masse, r27 }) => masse * ecartIndexation([r - 1], [r27]), {
    masse: D.indexation.masse2027,
    r27: D.revalorisation[2027],
  });

// Cotisation vieillesse patronale déplafonnée relevée de Δt points en 2027.
const masse2027 = (masse2025, w27) => masse2025 * (1 + D.salaires.smpt2026) * (1 + w27);
export const cotisations = (points2027 = D.cotisations.points2027) =>
  fourchette(({ points, msa, w27, a, theta, tw }) => (points / 100) * masse2027(D.cotisations.masse2025 + msa, w27) * a * (1 - theta * tw), {
    points: points2027,
    msa: D.cotisations.msa2025,
    w27: D.salaires.smpt2027,
    a: D.cotisations.partEncaissee,
    theta: D.cotisations.passageSalaires,
    tw: D.prelevementsHorsRetraite.taux,
  });
// Hausse de Δt points sur toutes les cotisations vieillesse : patronales et salariales, déplafonnées et plafonnées.
// Part salariale : le salaire brut ne change pas, aucun prélèvement perdu. Part patronale plafonnée : θ lié.
export const cotisationsToutes = (points2027) =>
  fourchette(({ msa, w27, a, theta, thetaLie, tw }) => {
    const k = D.cotisations.pointPlafonne2025 / D.cotisations.pointDeplafonne2025;
    return (points2027 / 100) * masse2027(D.cotisations.masse2025 + msa, w27) * (a * (1 - theta * tw) + 1 + k * (a * (1 - thetaLie * tw) + 1));
  }, {
    msa: D.cotisations.msa2025,
    w27: D.salaires.smpt2027,
    a: D.cotisations.partEncaissee,
    theta: D.cotisations.passageSalaires,
    thetaLie: D.cotisations.passageSalairesLie,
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

// Coût d'une ligne, pour tout parti : chaque paramètre du texte choisit un terme, un paramètre absent coûte 0.
//   age : { ageLegal, mesures2010, part, autres, premierPas } ; 62 ans : R23 ; 60 ans : R23 + R10 ; au-delà de la loi : relèvement
//   durees : [{ dq, part, c27, premierPas, carriereLongueHaut }] ; mico : { net, premierPas } ; aspa : { seul, couple, premierPas }
//   rsa : true ; indexation : { salaires: true } ou { revalorisation2027 } ; cotisations : { points }
// premierPas (règle G8, texte non daté ou progressif) : la borne basse est l'effet du premier pas que le texte énonce,
// 0 s'il n'en énonce pas ; le centre et le haut portent l'effet entier.
const ZERO = { bas: 0, central: 0, haut: 0 };
const deuxLectures = (x, y) => ({ bas: Math.min(x.bas, y.bas), central: (x.central + y.central) / 2, haut: Math.max(x.haut, y.haut) });
const etendre = (x, pas) => ({ bas: Math.min(x.bas, pas.bas), central: x.central, haut: Math.max(x.haut, pas.haut) });
const avecPremierPas = (t, pas) => ({ ...t, systeme: etendre(t.systeme, pas.systeme), financesPubliques: etendre(t.financesPubliques, pas.financesPubliques) });

// Mesure étalée sur n ans sans trajectoire annuelle : 1/n en 2027 au bas ; au centre et au haut, le rythme d'une source
// pour le même instrument (règle croisée de fonctionpublique-partis-design ; loi de 2023 : un trimestre par génération).
export const progressif = (total, n, pas) => {
  const p = Math.sign(total) * Math.min(Math.abs(pas), Math.abs(total));
  return { bas: total / n, central: p, haut: p };
};

// Âge légal au-delà de la loi de 2027 : trimestres d'âge ajoutés en 2027 fois le rendement d'un trimestre (étude d'impact).
// Pas d'effet d'emploi de 2010 dans la fourchette : il mesure le passage de 60 à 62 ans (insee2017), pas au-delà ;
// l'emploi de l'étude d'impact (ex ante) est une sensibilité (principe 11).
export function relevement(ageLegal, ans) {
  const q = progressif((ageLegal - D.loi2027.ageLegal) * 4, ans, 1);
  const sys = fourchette(({ q, y }) => -q * y, { q, y: D.relevement.parTrimestre });
  return { systeme: sys, financesPubliques: sys, trimestres: q, sensibilites: { omega: 0, emploi2023: prelevementsPerdus(-D.relevement.emploiParTrimestre * q.central, D.prelevementsHorsRetraite.taux.central) } };
}

function termeAge(a) {
  if (a.ageLegal > D.loi2027.ageLegal) return relevement(a.ageLegal, a.ans);
  const e23 = prelevementsPerdus(emploi23().central, D.prelevementsHorsRetraite.taux.central);
  if (a.ageLegal >= 62) return { systeme: r23(), financesPubliques: r23(), sensibilites: { omega: 0, emploi2023: e23 } };
  const m = a.mesures2010 ?? ["age62"];
  const e10 = D.emploi.reforme2010age62;
  if (a.part != null) {
    const sys = abrogationRN(a.autres ?? true, m);
    return { systeme: sys, financesPubliques: financesPubliques(sys, fois(e10, a.part)), sensibilites: { omega: -D.autresDepenses.part * (a.part * r10(m).central), emploi2023: e23 } };
  }
  const sys = somme(r23(), r10(m));
  return { systeme: sys, financesPubliques: financesPubliques(sys, e10), sensibilites: { omega: -D.autresDepenses.part * (1 * r10(m).central), emploi2023: e23 } };
}

function termeDuree(d) {
  if (d.carriereLongueHaut) {
    const x = dureeRNHaut();
    return { systeme: { bas: 0, central: 0, haut: x.systeme }, financesPubliques: { bas: 0, central: 0, haut: x.financesPubliques } };
  }
  return effetDuree(d.dq, d.part ?? 1, d.c27);
}

// Plusieurs trimestres : la Cour simule un trimestre (graphique 38) et un an (graphique 33), rien au-delà. Par trimestre,
// la fourchette tient entre ces deux simulations : bas la plus basse, centre l'an ramené au trimestre, haut un trimestre.
export function c27Plusieurs() {
  const c = D.courTrimestre.solde2027Md2024;
  const un = trimestreSurUnAn();
  return { bas: Math.min(c.bas, un), central: un, haut: c.haut };
}

export function cout(p) {
  const termes = [];
  // premierPas : 0 (aucun premier pas énoncé), ou, pour l'âge, les paramètres du premier pas.
  const ajoute = (nom, t, x, variante) => {
    if (x.premierPas === undefined) return termes.push([nom, t]);
    termes.push([nom, avecPremierPas(t, x.premierPas === 0 ? { systeme: ZERO, financesPubliques: ZERO } : variante(x.premierPas))]);
  };
  const seul = (x) => ({ systeme: x, financesPubliques: x });
  if (p.age) ajoute("age", termeAge(p.age), p.age, (o) => termeAge({ ...p.age, ...o }));
  if (p.mico) ajoute("mico", seul(mico(p.mico.net)), p.mico);
  if (p.aspa) ajoute("aspa", seul(aspa(p.aspa.seul, p.aspa.couple)), p.aspa);
  if (p.rsa) termes.push(["rsa", seul(rsa())]);
  for (const [i, d] of (p.durees ?? []).entries()) ajoute(`duree${i}`, termeDuree(d), d);
  if (p.indexation) {
    const x = p.indexation.salaires ? indexation() : revalorisation2027(p.indexation.revalorisation2027);
    termes.push(["indexation", { systeme: x, financesPubliques: x }]);
  }
  if (p.cotisations) {
    // Recette : le coût est son opposé. Deux lectures d'un texte qui ne nomme ni payeur ni plafond : les deux en bornes,
    // le centre à leur milieu.
    const r = p.cotisations.toutes ? deuxLectures(cotisations(p.cotisations.points), cotisationsToutes(p.cotisations.points)) : cotisations(p.cotisations.points);
    const x = { bas: 0 - r.haut, central: 0 - r.central, haut: 0 - r.bas };
    termes.push(["cotisations", { systeme: x, financesPubliques: x, recette: r }]);
  }
  const s = termes.map(([, t]) => t.sensibilites).find(Boolean) ?? { omega: 0, emploi2023: 0 };
  return {
    systeme: somme(...termes.map(([, t]) => t.systeme)),
    financesPubliques: somme(...termes.map(([, t]) => t.financesPubliques)),
    composantes: Object.fromEntries(termes),
    sensibilites: s,
  };
}

// Paramètres des quatre lignes de 2024 (data/programmes.js).
export const PARAMETRES_2024 = {
  RN: {
    age: { ageLegal: 60, mesures2010: ["age62", "duree2014"], part: D.carrieresLongues.partAvant20.central, premierPas: { autres: false } },
    durees: [{ carriereLongueHaut: true }, { dq: D.dureeAutres.trimestresLoi - D.dureeAutres.trimestresRN, part: { bas: 1 - D.carrieresLongues.partAvant20.haut, central: 1 - D.carrieresLongues.partAvant20.central, haut: 1 - D.carrieresLongues.partAvant20.bas }, premierPas: 0 }],
  },
  NFP: {
    age: { ageLegal: 60, mesures2010: ["age62", "age67"] },
    mico: { net: D.smicNFP.net },
    aspa: {},
    rsa: true,
    durees: [{ dq: (() => { const q = Object.values(D.dureeNFP.trimestres2014).map((x) => x - D.dureeNFP.trimestresNFP); return { bas: 0, central: Math.min(...q), haut: Math.max(...q) }; })(), c27: c27Plusieurs() }],
  },
  NFPindexation: { indexation: { salaires: true } },
  NFPcotisations: { cotisations: {} },
};

// Les quatre lignes de data/programmes.js, chacune un appel de cout(). md = coût pour les finances publiques.
export function mesures() {
  const [rn, nfp, idx, cot] = ["RN", "NFP", "NFPindexation", "NFPcotisations"].map((k) => cout(PARAMETRES_2024[k]));
  return {
    RN: {
      poste: "Abrogation de la réforme des retraites",
      systeme: rn.systeme,
      financesPubliques: rn.financesPubliques,
      composantes: { r23: r23(), r10: r10(["age62", "duree2014"]), dureeHaut: dureeRNHaut(), dureeAutres: dureeAutres() },
      sensibilites: rn.sensibilites,
    },
    NFP: {
      poste: "Retraite à 60 ans et minimum contributif",
      systeme: nfp.systeme,
      financesPubliques: nfp.financesPubliques,
      composantes: { r23: r23(), r10: r10(), age: nfp.composantes.age.systeme, fpAge: nfp.composantes.age.financesPubliques, mico: nfp.composantes.mico.systeme, aspa: nfp.composantes.aspa.systeme, rsa: nfp.composantes.rsa.systeme, duree: nfp.composantes.duree0 },
      sensibilites: nfp.sensibilites,
    },
    NFPindexation: {
      poste: "Indexation des pensions sur les salaires",
      systeme: idx.systeme,
      financesPubliques: idx.financesPubliques,
      cumul2025a2027: cumulIndexation(),
    },
    NFPcotisations: {
      poste: "Cotisation vieillesse patronale +0,25 pt par an",
      systeme: cot.composantes.cotisations.recette,
      financesPubliques: cot.composantes.cotisations.recette,
    },
  };
}

// Partis d'aujourd'hui (data/partis.js), 2027, contre la loi en vigueur. Clé « <parti>:<texte>:<mesure> » ; md : coût central
// pour les finances publiques, null pour une mesure hors modèle (raison donnée). Règles G2 à G10 de pensions-partis-design.
export function lignesPartis() {
  const P = D.partis2027;
  const L = D.loi2027;
  const ligne = (parti, texte, mesure, p, extra = {}) => {
    const c = cout(p);
    return { cle: `${parti}:${texte}:${mesure}`, parti, texte, mesure, systeme: c.systeme, financesPubliques: c.financesPubliques, md: c.financesPubliques.central, composantes: c.composantes, sensibilites: c.sensibilites, ...extra };
  };
  const hors = (parti, texte, mesure, raison) => ({ cle: `${parti}:${texte}:${mesure}`, parti, texte, mesure, md: null, raison });
  const plusieurs = c27Plusieurs();
  return [
    ligne("LFI", P.LFI.texte, "Retraite à 60 ans pour 40 annuités", {
      age: { ageLegal: P.LFI.ageLegal, mesures2010: ["age62"], premierPas: { ageLegal: 62 } },
      durees: [{ dq: { bas: 0, central: L.trimestres - P.LFI.trimestres, haut: L.trimestres - P.LFI.trimestres }, c27: plusieurs }],
    }),
    ligne("LFI", P.LFI.texte, "Pension d'une carrière complète au Smic", { mico: { net: P.LFI.micoNet } }),
    ligne("LFI", P.LFI.texte, "Minimum vieillesse au seuil de pauvreté", { aspa: { seul: P.LFI.aspa.seul, couple: P.LFI.aspa.couple } }, { textes: [P.LFI.texte, P.LFI.aspa.texteCouple] }),
    ligne("PS", P.PS.texte, "Âge légal à 62 ans", { age: { ageLegal: P.PS.ageLegal } }),
    ligne("PS", P.PS.texte, "Durée de 43 annuités", { durees: [{ dq: { bas: L.trimestres - P.PS.trimestres, central: (L.trimestres - P.PS.trimestres) / 2, haut: 0 } }] }),
    hors("PS", P.PS.texte, "Retraites agricoles à 85 % du Smic", "aucune donnée publiée ne donne le nombre et les pensions des carrières agricoles complètes sous 85 % du Smic (msaRetraites2025) ; la loi n° 2020-839 garantit déjà 85 % du Smic net agricole aux chefs d'exploitation à carrière complète"),
    ligne("Écologistes", P.Ecologistes.texte, "Retraite à 62 ans", { age: { ageLegal: P.Ecologistes.ageLegal } }),
    ligne("Écologistes", P.Ecologistes.texte, "Minimum contributif et Aspa au seuil de pauvreté", { mico: { net: D.aspa.seuilPauvrete2027, premierPas: 0 }, aspa: { premierPas: 0 } }),
    hors("Écologistes", P.Ecologistes.texte, "Indexation différenciée des pensions", "le texte ne donne ni règle, ni seuil, ni taux"),
    hors("Écologistes", P.Ecologistes.texte, "Sous-indexer les hautes retraites", "le texte ne donne ni seuil ni taux"),
    ligne("Écologistes", P.Ecologistes.texte, "Cotisations vieillesse +0,2 point par an", { cotisations: { points: P.Ecologistes.points2027, toutes: true } }),
    hors("Renaissance", "attalMesure-retraite-duree-cotisation", "Retraite à la durée de cotisation", "aucun texte du parti ne donne la durée requise, le paramètre qui fixe le coût"),
    ligne("Renaissance", P.Renaissance.texte, "Année blanche en 2028", {}, { date: P.Renaissance.anneeBlanche }),
    ligne("Horizons", P.Horizons.texte, "Retraite à 65 ans et 45 ans de cotisation", {
      age: { ageLegal: P.Horizons.ageLegal, ans: P.Horizons.ans },
      durees: [{ dq: progressif(L.trimestres - P.Horizons.trimestres, P.Horizons.ans, 1) }],
    }),
    ligne("RN", P.RN.texte, "Réforme des retraites de Marine Le Pen", {
      age: { ageLegal: P.RN.ageLegal },
      durees: [{ dq: L.trimestres - P.RN.trimestres }],
    }, { textes: [P.RN.texte, P.RN.texteParametres], chiffreParti: P.RN.chiffreParti }),
    hors("RN", P.RN.texte, "Réparation du système de retraites actuel", "le texte ne donne aucun paramètre, et aucun texte du groupe RN lu ne le donne"),
    ligne("MoDem", P.MoDem.texte, "Année blanche sur les pensions en 2027", { indexation: { revalorisation2027: P.MoDem.revalorisation2027 } }),
    ligne("MoDem", P.MoDem.texte, "Fin de l'indexation automatique des pensions", {}, { textes: [P.MoDem.texte, P.MoDem.texteFinIndexation] }),
  ];
}
