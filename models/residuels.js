// Mesures des restes « Autres mesures » chiffrées par 749, Md€ en 2027 contre la loi en vigueur.
// Données et sources : data/residuels.js. Une somme d'une année passée est portée en 2027 à part de PIB constante.
//
//   APL         = 10 % × aides personnelles au logement 2027
//   Logements   = (200 000 − logements sociaux financés) × aide publique par logement
//                 aide : TVA réduite et crédits du FNAP ; haut : avec l'avantage de taux des prêts et la TFPB
//   PTZ ancien  = prêts de l'ancien ajoutés × coût d'un PTZ pour l'État
//                 prêts : régimes passés où l'ancien était ouvert (2017 avec travaux, 2010 sans), à l'échelle du neuf,
//                 moins l'ancien déjà financé
//   RLS         = 98 % × RLS 2027 (la baisse de loyer diminue l'APL d'autant)
//   VSS         = 2,6 Md€ − dépense actuelle (bas : axe du DPT ; haut : actions 25 et 26 du programme 137)
//   TVA         = dépenses des ménages TTC × (10 % − 5,5 %) / 1,10
//   Musées      = billetterie des musées nationaux
//   RN Prisons  = 0 : le texte du RN le plus proche du programme demande le plan 15 000, déjà voté
//   RN Vitale   = coût d'un scénario biométrique IGF-IGAS / sa durée

import { DONNEES as D } from "../data/residuels.js";
import { DONNEES as DR } from "../data/retraites.js";
import { PIB_2024 } from "../data/immigration.js";
import { DONNEES as DE } from "../data/economiesrn.js";

const PIB = { 2023: DE.pib2023, 2024: PIB_2024.md, 2025: DR.pib.md2025, 2026: DR.pib.md2026, 2027: DR.pib.md2027 };
const vers2027 = (m, annee) => (m * PIB[2027]) / PIB[annee];
const md = (x) => x / 1000;
const somme = (o) => Object.values(o).reduce((s, x) => s + x, 0);

export function apl() {
  const a = D.apl;
  const base = (b) => b.action01 - b.frais;
  const [x, y] = [base(a.plf2027), vers2027(base(a.lfi2026), 2026)];
  return { bas: md(Math.min(x, y) * a.hausse), central: md(x * a.hausse), haut: md(Math.max(x, y) * a.hausse) };
}

export function logements() {
  const L = D.logements;
  const fnap = vers2027(L.fnapCP2027, 2027) / L.finances[2025];
  const tva2024 = vers2027(L.tvaNeuf2024, 2024) / L.finances[2024];
  const tva2025 = vers2027(somme(L.tvaDepensesFiscales2025), 2025) / L.finances[2025];
  const taux = vers2027(L.avantageTauxLLS2024, 2024) / L.finances[2024];
  const tfpb = vers2027(L.tfpbEtat2026, 2026) / L.tfpbLocaux;
  const ajout = (annee) => L.cible - L.finances[annee];
  return {
    parLogement: { fnap, tva2024, tva2025, taux, tfpb },
    bas: md(ajout(2025) * (tva2025 + fnap)),
    central: md(ajout(2025) * (tva2024 + fnap)),
    haut: md(ajout(2024) * (tva2024 + fnap + taux + tfpb)),
  };
}

// Prêts de l'ancien que la loi en vigueur ne finance pas : zones A et B1, et logements sans travaux partout.
// Chaque régime passé est porté à l'échelle d'aujourd'hui par le rapport des PTZ du neuf, puis l'ancien déjà financé est retiré.
export function ptzAncien() {
  const P = D.ptz;
  const aujourdhui = {
    bas: { neuf: P.neuf2024, ancien: P.ancien2024 },
    haut: { neuf: P.prets2025 * (P.neuf2024 / P.prets2024), ancien: P.prets2025 * (P.ancien2024 / P.prets2024) },
  };
  const avecTravaux = somme(P.ancien2017);
  const sansTravaux = somme(P.ancien2010);
  const coutPret = vers2027(P.avantageTaux2024 / P.prets2024, 2024) * 1e6;
  const prets = {
    bas: (avecTravaux * aujourdhui.bas.neuf) / somme(P.neuf2017),
    central: (sansTravaux * aujourdhui.bas.neuf) / somme(P.neuf2010) - aujourdhui.bas.ancien,
    haut: (sansTravaux * aujourdhui.haut.neuf) / somme(P.neuf2010) - aujourdhui.haut.ancien,
  };
  const f = (n) => (n * coutPret) / 1e9;
  return { avecTravaux, sansTravaux, coutPret, prets, bas: f(prets.bas), central: f(prets.central), haut: f(prets.haut) };
}

export function rls() {
  const R = D.rls;
  return { bas: md(R[2027] * R.partApl), central: md(R[2027] * R.partApl), haut: md(vers2027(R[2025], 2025) * R.partApl) };
}

export function vss() {
  const V = D.vss;
  return { bas: md(V.cible - V.axeDPT2026), central: md(V.cible - V.axeDPT2026), haut: md(V.cible - V.p137Actions25et26) };
}

export function tvaTransports() {
  const T = D.transports;
  const ecart = (T.tauxActuel - T.tauxNFP) / (1 + T.tauxActuel);
  const m = T.menages2024;
  const f = (base) => md(vers2027(base, 2024) * ecart);
  return { bas: f(m.ferroviaire + m.combine + m.maritime), central: f(somme(m)), haut: f(somme(m)) };
}

export function musees() {
  const B = D.musees.billetterie2025;
  const f = (x) => md(vers2027(x, 2025));
  return { bas: f(somme(D.musees.grands2025)), central: f(B.operateurs175 - B.cmn), haut: f(B.avecGrandPalais - B.cmn) };
}

// RN. Places de prison : le plan 15 000 que demande le texte retenu (rnIICF1374) est dans la loi en vigueur.
export const prisons = () => ({ bas: 0, central: 0, haut: 0 });

// RN. Carte Vitale biométrique, coût annuel du renouvellement : reconnaissance faciale au bas, empreintes au haut avec les
// feuilles de soins non sécurisées que le rapport laisse hors chiffrage, central entre les deux techniques.
export function carteVitale() {
  const V = D.carteVitale;
  const f = (x) => md(vers2027(x, 2023));
  const faciale = V.faciale.cout / V.faciale.annees;
  const empreintes = V.empreintes.cout / V.empreintes.annees;
  return { bas: f(faciale), central: f((faciale + empreintes) / 2), haut: f(empreintes + V.feuillesNonSecurisees) };
}

// RN. Abrogation de la réforme de l'assurance chômage de juillet 2024 : jamais appliquée, rien à abroger en 2027.
export const chomage = () => ({ bas: 0, central: 0, haut: 0 });

export const mesuresRN = () => ({ prisons: prisons(), carteVitale: carteVitale(), chomage: chomage() });

// RN 2027, places de prison au-delà de la loi : places · coût d'une place nette · part payée en 2027, en Md€ de 2027.
export function prisons2027() {
  const P = D.prisons2027;
  const places = { bas: P.places - P.placesNettesPlan, haut: P.places };
  const part = { bas: P.premiereAnnee.cp / P.premiereAnnee.coutTotal, haut: 1 / P.dureeAns };
  const cout = { bas: P.coutMoyenCour, haut: P.depenses / P.placesNettes };
  const f = (n, p, c) => md(vers2027(n * c * p, P.anneeCout));
  return {
    bas: f(places.bas, part.bas, cout.bas),
    central: f((places.bas + places.haut) / 2, part.haut, (cout.bas + cout.haut) / 2),
    haut: f(places.haut, part.haut, cout.haut),
  };
}

// Partis d'aujourd'hui (data/partis.js), 2027. Clé « <parti>:<texte>:<mesure> » ; financesPubliques : coût pour les finances
// publiques ; md : son centre. RN, contre-budget 2027 (cbRn2027) : « carte vitale biométrique », technique non précisée ;
// carteVitale() porte déjà les deux techniques en bornes (règles de rn-today-design-r1).
export function lignesPartis() {
  const ligne = (mesure, x) => ({ cle: `RN:cbRn2027:${mesure}`, parti: "RN", texte: "cbRn2027", mesure, systeme: x, financesPubliques: x, md: x.central });
  return [ligne("30 000 places de prison", prisons2027()), ligne("Carte Vitale biométrique", carteVitale())];
}

export const mesuresNFP = () => ({
  apl: apl(),
  logements: logements(),
  ptz: ptzAncien(),
  rls: rls(),
  vss: vss(),
  transportsTva: tvaTransports(),
  musees: musees(),
});
