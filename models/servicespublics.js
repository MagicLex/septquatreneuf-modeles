// Services publics du NFP en 2027, Md€ courants contre la loi en vigueur. Données et sources : data/servicespublics.js.
//
//   École     = φ · [ Σ_degré R_degré · (1 − b) + transports + fournitures + périscolaire ] + haut : Σ T_degré · (f*/f − 1)
//               internat b retiré au bas et au central ; bas : élèves du public seuls ; périscolaire : composante Montaigne
//   Autonomie = φ · τ · 12 · S · UC · ḡ      bas et central : jeunes hors du domicile parental et voie professionnelle ;
//               haut : tous les ménages pauvres
//   Crèches   = φ · P · c                   c coût public annuel d'une place
//   Culture   = 1 % · PIB − dépense publique culturelle ;  Sport = 1 % · budget de l'État − moyens du ministère
// Une dépense d'une année passée est portée en 2027 à part de PIB constante (hypothèse 749).

import { DONNEES as D } from "../data/servicespublics.js";
import { DONNEES as DR } from "../data/retraites.js";
import { PIB_2024 } from "../data/immigration.js";
import { COFOG_2024 } from "../data/themes.js";

const vers2027 = (m, pib) => (m * DR.pib.md2027) / pib;
const de2014 = (m) => vers2027(m, D.pib2014) / 1000;
const de2024 = (m) => vers2027(m, PIB_2024.md) / 1000;

export function ecole() {
  const e = D.ecole;
  const part = (n) => n.public / n.total;
  const partPublic = (e.eleves.premier.public + e.eleves.second.public) / (e.eleves.premier.total + e.eleves.second.total);
  const { college, lycee } = e.eleves;
  const frequentationSecond = (e.frequentation.college * college + e.frequentation.lycee * lycee) / (college + lycee);
  const internat = (e.partInternes * e.pensionEnDemiPensions) / (e.partInternes * e.pensionEnDemiPensions + frequentationSecond);
  const composantes = (publicSeul, avecInternat) => {
    const p = (n) => (publicSeul ? part(n) : 1);
    return {
      cantinePremier: de2014(e.restaurationMenages2014.premier) * p(e.eleves.premier),
      cantineSecond: de2014(e.restaurationMenages2014.second) * p(e.eleves.second) * (avecInternat ? 1 : 1 - internat),
      transports: de2024(e.transports2024) * (publicSeul ? partPublic : 1),
      fournitures: de2024(e.fournitures2024) * (publicSeul ? partPublic : 1),
      periscolaire: publicSeul ? e.periscolaireMontaigne.public : e.periscolaireMontaigne.tous,
    };
  };
  const somme = (c) => Object.values(c).reduce((s, x) => s + x, 0);
  const frequentation =
    de2014(e.restaurationTotale2014.premier) * (e.frequentationGratuite / e.frequentation.premier - 1) +
    de2014(e.restaurationTotale2014.second) * (e.frequentationGratuite / frequentationSecond - 1);
  const tous = composantes(false, false);
  const publics = composantes(true, false);
  const avecInternat = composantes(false, true);
  return {
    bas: e.rythme.bas * somme(publics),
    central: e.rythme.central * somme(tous),
    haut: e.rythme.haut * somme(avecInternat) + frequentation,
    composantes: { tous, publics, avecInternat },
    internat,
    frequentationSecond,
    effetFrequentation: frequentation,
    periscolaire: { central: tous.periscolaire, bas: e.rythme.bas * publics.periscolaire },
  };
}

export function ucPauvres() {
  return D.autonomie.pauvresParType.reduce((s, g) => s + g.n * 1000 * g.ucParPersonne, 0);
}

export function autonomie() {
  const a = D.autonomie;
  const S = DR.aspa.seuilPauvrete2027;
  const annuel = (seuil, uc) => (12 * seuil * uc * a.intensite) / 1e9;
  const ucJeunes = a.jeunesPauvres + a.elevesPro * a.pauvreteMineurs * a.ucElevePro;
  return {
    bas: a.rythme.bas * a.recours.bas * annuel(S.bas, ucJeunes),
    central: a.rythme.central * a.recours.central * annuel(S.central, ucJeunes),
    haut: a.rythme.haut * a.recours.haut * annuel(S.haut, ucPauvres()),
    ucJeunes,
    ucPauvres: ucPauvres(),
  };
}

export function creches() {
  const c = D.creches;
  const psu = c.coutRevientPSU2024 * (1 - c.partFamilles);
  const autre = c.coutPublicAccueilFormel;
  const cout = (parPlace) => (c.places * vers2027(parPlace, PIB_2024.md)) / 1e9;
  return {
    bas: c.rythme.bas * cout(autre),
    central: c.rythme.central * cout((psu + autre) / 2),
    haut: c.rythme.haut * cout(psu),
    coutPublicPSU: psu,
    investissement: { bas: (c.places * c.investissementParPlace.marchand) / 1e9, haut: (c.places * c.investissementParPlace.public) / 1e9 },
  };
}

export function culture() {
  const k = D.culture;
  const cible = k.cible * DR.pib.md2027;
  const culturel = COFOG_2024.groupes["08.2"];
  const medias = COFOG_2024.groupes["08.3"];
  return {
    bas: k.rythme.bas * (cible - de2024((culturel + medias) * 1000)),
    central: k.rythme.central * (cible - de2024(culturel * 1000)),
    haut: k.rythme.haut * (cible - culturel),
    cible,
  };
}

export function sport() {
  const s = D.sport;
  const cible = (s.cible * s.budgetEtat2027) / 1000;
  const taxes = (s.plafonds.taxeBuffet + s.plafonds.parisSportifs) / 1000;
  const deplafonnement =
    (Math.max(0, s.rendementParisSportifs2027 - s.plafonds.parisSportifs) + Math.max(0, s.rendementTaxeBuffet2025 - s.plafonds.taxeBuffet)) / 1000;
  return {
    bas: s.rythme.bas * (cible - s.mission / 1000 - taxes),
    central: s.rythme.central * (cible - s.programme219 / 1000 - taxes),
    haut: s.rythme.haut * (cible - s.programme219 / 1000),
    cible,
    deplafonnement,
  };
}

export function cultureSport() {
  const c = culture();
  const s = sport();
  return { bas: c.bas + s.bas, central: c.central + s.central, haut: c.haut + s.haut, culture: c, sport: s };
}

export const mesures = () => ({ ecole: ecole(), autonomie: autonomie(), creches: creches(), cultureSport: cultureSport() });
