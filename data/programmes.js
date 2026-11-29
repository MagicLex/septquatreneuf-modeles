import { FISCALITE as FISC, ENTREES } from "./fiscalite.js";
import { ENTREES as ENTREES_SMIC } from "./smic.js";
import { scenario as scenarioSmic, NFP_2024 } from "../models/smic.js";
import { SOURCES_TVA_MENAGE } from "./tva-menage.js";
import { TEXTES } from "./partis.js";
import { blocage } from "../models/prix.js";
import { DONNEES as DONNEES_PRIX, SOURCES_PRIX } from "./prix.js";
import { indexation } from "../models/fonctionpublique.js";
import { MONTAIGNE_INDEXATION } from "./fonctionpublique.js";

const FISCALITE = FISC.mesures;
const MONTAIGNE = ENTREES.montaigne;

// Programmes des législatives 2024. Montants en milliards d'euros par an, à horizon 2027.
// fiscalite : clé de la mesure dans data/fiscalite.js, pour modele « fiscalite ».
// Les autres postes portent le chiffre de l'Institut Montaigne.
// residuel: reste Montaigne, moins le chiffre Montaigne de chaque poste sorti en ligne propre.
// phare: le financement que le programme met en avant ; plusieurs postes phare sont additionnés (Montaigne range les allocations familiales réservées aux Français dans les économies sur l'immigration). Une chaîne nomme le groupe du poste à la place de son nom.
// soldeMontaigne: manque total de la synthèse Montaigne, en comparaison (principe 9).
// cat : instrument Mésange du poste (data/multiplicateurs.js).
// immigration : poste qui change la politique d'immigration ou d'asile (models/immigration.js).
// modele : poste chiffré par un modèle de 749 au lieu de Montaigne (models/<modele>.js) ; mdMontaigne : le chiffre Montaigne remplacé.

import { haussePoint, classes } from "../models/fonctionpublique.js";
import { MONTAIGNE as MONTAIGNE_FP } from "./fonctionpublique.js";

const dixiemes = (x) => Math.round(x * 10) / 10;

import { COFOG_2024 } from "./themes.js";
import { APU } from "./apu-series.js";
import { SOURCES_UKRAINE } from "./ukraine.js";

import { mesures as mesuresRetraites } from "../models/retraites.js";
import { DONNEES as DONNEES_RETRAITES } from "./retraites.js";
import { mesures as mesuresEconomies } from "../models/economiesrn.js";
import { mesuresNFP as mesuresResiduelsNFP, mesuresRN as mesuresResiduelsRN } from "../models/residuels.js";
import { MONTAIGNE_NFP, MONTAIGNE_RN, SOURCES_RESIDUELS } from "./residuels.js";
import { DONNEES as DONNEES_ECONOMIES } from "./economiesrn.js";
import { abrogation } from "../models/asile.js";
import { mesures as mesuresServices } from "../models/servicespublics.js";
import { DONNEES as DONNEES_SERVICES } from "./servicespublics.js";

// Lignes de retraite : modèle 749 (models/retraites.js). md = coût pour les finances publiques en 2027 ;
// systeme = coût pour le système de retraite ; bas et haut = fourchette du coût pour les finances publiques.
const RETRAITES = mesuresRetraites();

// Lignes d'économies du RN : modèle 749 (models/economiesrn.js). md = économie centrale en 2027.
const ECONOMIES = mesuresEconomies();
const MONTAIGNE_ECO = DONNEES_ECONOMIES.montaigne;
const IMMIGRATION = "Restrictions liées à l'immigration";
const ligneEconomie = (k, poste, mdMontaigne, extra = {}) => {
  const m = ECONOMIES[k];
  return { poste, md: dixiemes(m.central), bas: dixiemes(m.bas), haut: dixiemes(m.haut), modele: "economiesrn", mdMontaigne, cat: "depensePublique", ...extra };
};
const SERVICES = mesuresServices();
const MONTAIGNE_SP = DONNEES_SERVICES.montaigne;
const ligneService = (k, poste, mdMontaigne, extra = {}) => {
  const m = SERVICES[k];
  return { poste, md: dixiemes(m.central), bas: dixiemes(m.bas), haut: dixiemes(m.haut), modele: "servicespublics", mdMontaigne, cat: "depensePublique", ...extra };
};
const MONTAIGNE_RETRAITES = { RN: DONNEES_RETRAITES.montaigne.RN.total, NFP: DONNEES_RETRAITES.montaigne.NFP.total, NFPindexation: DONNEES_RETRAITES.montaigne.indexation.total, NFPcotisations: DONNEES_RETRAITES.montaigne.cotisations.total };
// Abrogation des lois asile et immigration (models/asile.js) : coût en 2027, négatif pour une économie.
const ABROGATION = abrogation().total;
// Mesures des restes « Autres mesures » : modèle 749 (models/residuels.js), mdMontaigne le chiffre Montaigne remplacé.
const RESIDUELS_NFP = mesuresResiduelsNFP();
const RESIDUELS_RN = mesuresResiduelsRN();
const ligneResidu = (k, poste, cat, mesures = RESIDUELS_NFP, montaigne = MONTAIGNE_NFP) => {
  const m = mesures[k];
  return { poste, md: dixiemes(m.central), bas: dixiemes(m.bas), haut: dixiemes(m.haut), modele: "residuels", residu: k, mdMontaigne: montaigne[k], cat };
};
// Postes RN sans paramètre dans aucun texte du parti, ou sans base officielle : chiffre Institut Montaigne, affiché comme tel.
const RN_MONTAIGNE = [
  ["enseignants", "Revalorisation du métier d'enseignant"],
  ["hausses10", "Hausses de salaire de 10 % sans cotisations patronales en plus", "cotisationsEmployeurs", "montaigneRN"],
  ["apprentissage", "Soutien à l'apprentissage"],
  ["isJeunes", "Impôt sur les sociétés supprimé 5 ans pour les entreprises créées avant 30 ans", "impotSocietes", "montaigneRN"],
  ["police", "Police municipale obligatoire au-delà de 10 000 habitants"],
  ["cantines", "80 % de produits français dans les cantines"],
  ["etudiantsMedecine", "Plus d'étudiants en médecine"],
  ["importations", "Contrôles des importations renforcés"],
].map(([k, poste, cat = "depensePublique", source = "montaigneRNmicro"]) => ({ poste, md: MONTAIGNE_RN[k], cat, chiffreMontaigne: true, source, residu: k }));
// R1 : le reste RN de Montaigne (32,3) moins le chiffre Montaigne de chaque poste sorti, sauf le PTZ du 3e enfant que
// les 85 Md€ ne comptent pas (G1). Ce qui reste est un arrondi, retiré des totaux.
export const RESTE_RN = 32.3
  - [MONTAIGNE.irMoins30, MONTAIGNE.part2eEnfant, MONTAIGNE.successionsRn, MONTAIGNE.cvaeC3s, MONTAIGNE.transmissions, MONTAIGNE.donationsRn, MONTAIGNE.demiPartVeuves].reduce((s, m) => s + m.md, 0)
  - ["medecins", "chomage", "prisons", "carteVitale", ...RN_MONTAIGNE.map((l) => l.residu)].reduce((s, k) => s + MONTAIGNE_RN[k], 0);
const ligneRetraite = (k, cat) => {
  const m = RETRAITES[k];
  return { poste: m.poste, md: dixiemes(m.financesPubliques.central), bas: dixiemes(m.financesPubliques.bas), haut: dixiemes(m.financesPubliques.haut), systeme: dixiemes(m.systeme.central), mdMontaigne: MONTAIGNE_RETRAITES[k], modele: "retraites", cat };
};


// Lignes prix et salaires (design prices-wages) : md = central, bas et haut = fourchette du coût.
const fourchette = (f) => ({ md: dixiemes(f.central), bas: dixiemes(f.bas), haut: dixiemes(f.haut) });
const SMIC_FP = scenarioSmic(NFP_2024).financesPubliques.hypotheses;
const smicFP = { bas: SMIC_FP.bas.cout, central: SMIC_FP.central.cout, haut: SMIC_FP.haut.cout };
const indexationFP = { bas: indexation("bas"), central: indexation("central"), haut: indexation("haut") };

// Textes des partis d'aujourd'hui (data/partis.js), une seule liste ; une source déjà nommée sous le même id garde son titre.
const SOURCES_TEXTES = Object.fromEntries(TEXTES.map((t) => [t.id, { titre: `${t.parti}, ${t.document ?? t.titre}, ${t.date}`, url: t.url }]));

export const SOURCES = {
  ...SOURCES_TEXTES,
  ...ENTREES.sources,
  ...ENTREES_SMIC.sources,
  ...SOURCES_TVA_MENAGE,
  ...SOURCES_RESIDUELS,
  ...SOURCES_PRIX,
  montaigneRN: {
    titre: "Institut Montaigne, Législatives 2024, synthèse Rassemblement national",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/synthese",
  },
  montaigneNFP: {
    titre: "Institut Montaigne, Législatives 2024, synthèse Nouveau Front populaire",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/synthese",
  },
  montaigneCP: {
    titre: "Institut Montaigne, communiqué du 5 juillet 2024, chiffrage global des programmes",
    url: "https://institutmontaigne.org/communiques-de-presse/legislatives-2024-chiffrage-global-des-programmes",
  },
  inseePop: {
    titre: "Insee, population au 1er janvier 2026 (provisoire) : 69 082 milliers",
    url: "https://www.insee.fr/fr/statistiques/5225246",
  },
  inseeDep: {
    titre: "Insee Première n° 2093, février 2026 : dépenses publiques par fonction en 2024",
    url: "https://www.insee.fr/fr/statistiques/8735252",
  },
  insee3201: {
    titre: `Insee, comptes nationaux annuels base 2020, tableau 3.201, dépenses et recettes des administrations publiques, téléchargé le ${APU.telecharge}`,
    url: APU.page,
  },
  inseeAPU: {
    titre: "Insee, dépenses et recettes publiques en % du PIB, 2024 : 57,0 % et 51,2 %",
    url: "https://www.insee.fr/fr/statistiques/2381414",
  },
  mesange2017: {
    titre: "Insee et DG Trésor, Le modèle macroéconométrique Mésange : réestimation et nouveautés, document de travail G2017/04, mai 2017, partie 4.1",
    url: "https://www.insee.fr/fr/statistiques/2848300",
  },
  mesangeIC2024: {
    titre: "Insee, Construction d'intervalles de confiance et relecture du passé avec le modèle Mésange, document de travail 2024-07, avril 2024, tableau 2",
    url: "https://www.insee.fr/fr/statistiques/8181884",
  },
  cnavTaux2026: {
    titre: "Cnav, circulaire 2026-23, Plafond de la sécurité sociale, taux et assiettes de cotisations, 6 août 2026",
    url: "https://legislation.lassuranceretraite.fr/Documents/Circulaires/Pdf/circulaire_cnav_2026_23_06082026.pdf",
  },
  cotisationsSalariales: {
    titre: "Service-public.fr, Cotisations salariales, salarié du secteur privé (F2302), vérifié le 1er janvier 2026",
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2302",
  },
  inseeCofog: {
    titre: "Insee, Les comptes de la Nation en 2024, tableau 3.301, Dépenses des administrations publiques (S13) ventilées par fonction, 2024",
    url: "https://www.insee.fr/fr/statistiques/8574707?sommaire=8574832",
  },
  dreesRetraites2026: {
    titre: "DREES, Les retraités et les retraites, édition 2026, fiche 10, Les masses financières relatives aux pensions de retraite, encadré 1",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-10/RR2026%20-%20Fiche%2010%20-%20Les%20masses%20financi%C3%A8res%20relatives%20aux%20pensions%20de%20retraite.pdf",
  },
  eurostatCofog2019: {
    titre: "Eurostat, Manual on sources and methods for the compilation of COFOG statistics, édition 2019 (KS-GQ-19-010), annexe, groupes 10.1 à 10.3",
    url: "https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/-/ks-gq-19-010",
  },
  inseeCofogSerie: {
    titre: "Insee, Comptes nationaux annuels base 2020, tableau 3.301, Dépenses des administrations publiques (S13) ventilées par fonction, 1995 à 2024",
    url: "https://www.insee.fr/fr/statistiques/8574707",
  },
  dreesCps05: {
    titre: "DREES, La protection sociale en France et en Europe en 2024, fiche 05, Le risque vieillesse-survie : 426,7 milliards d'euros",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-03/CPS2025%20-%20Fiche%2005%20-%20Le%20risque%20vieillesse-survie.pdf",
  },
  dreesCps08: {
    titre: "DREES, La protection sociale en France et en Europe en 2024, fiche 08, Le risque famille, tableau 1",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-03/CPS2025%20-%20Fiche%2008%20-%20Le%20risque%20famille.pdf",
  },
  dreesCps09: {
    titre: "DREES, La protection sociale en France et en Europe en 2024, fiche 09, Le risque emploi, tableau 1",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-03/CPS2025%20-%20Fiche%2009%20-%20Le%20risque%20emploi.pdf",
  },
  dreesCps11: {
    titre: "DREES, La protection sociale en France et en Europe en 2024, fiche 11, Le risque pauvreté et exclusion sociale, tableau 1",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2026-03/CPS2025%20-%20Fiche%2011%20-%20Le%20risque%20pauvret%C3%A9%20et%20exclusion%20sociale.pdf",
  },
  plfss2026Ondam: {
    titre: "PLFSS 2026, annexe 5, Ondam et dépenses de santé, octobre 2025, tableau 1 : Ondam 2024 exécuté, 256,4 Md€",
    url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1088682/file/PLFSS2026-Annexe5-2025-10-14_avec%20couverture-2.pdf",
  },
  unedic2024: {
    titre: "Unédic, Rapport financier 2024, compte de résultat : ARE 32 580 M€, autres allocations 3 332 M€",
    url: "https://www.unedic.org/storage/uploads/2025/07/18/Unedic_RAFi2024_global-V2_p_uid_687a1c732d1d8.pdf",
  },
  rap117: {
    titre: "Rapport annuel de performances 2024, mission Engagements financiers de l'État, programme 117 Charge de la dette et trésorerie de l'État, exécution 2024",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/906946/file/Engagements_financiers_%C3%89tat.pdf",
  },
  rapDefense: {
    titre: "Rapport annuel de performances 2024, mission Défense : crédits de paiement, programme 146 action 13 Soutien à l'effort de défense de pays tiers, contributions à la FEP Ukraine",
    url: "https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PJL-1285/Defense.pdf",
  },
  senat513: SOURCES_UKRAINE.senat513,
  rapSecurites: {
    titre: "Rapport annuel de performances 2024, mission Sécurités, crédits de paiement exécutés",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/907009/file/Securites.pdf",
  },
  rapJustice: {
    titre: "Rapport annuel de performances 2024, mission Justice, crédits de paiement exécutés",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/906967/file/Justice.pdf",
  },
  rapImmigration: {
    titre: "Rapport annuel de performances 2024, mission Immigration, asile et intégration, crédits de paiement exécutés",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/906961/file/Immigration_asile_integration.pdf",
  },
  dptImmigration: {
    titre: "PLF 2026, document de politique transversale Politique française de l'immigration et de l'intégration, récapitulation des crédits, exécution 2024 (programme 183 Protection maladie compris)",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1090089/file/8-DPT2026_Immigration.pdf",
  },
  jauneUE2026: {
    titre: "PLF 2026, annexe Relations financières avec l'Union européenne, partie 3.4.2 : PSR-UE 2024 exécuté, 22 276 M€",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1090004/file/13-Jaune2026_Relations_Financieres_UE.pdf",
  },
  nebEcologie2024: {
    titre: "Cour des comptes, Analyse de l'exécution budgétaire 2024, mission Écologie, développement et mobilité durables, avril 2025 : programme 345, 5 701,91 M€ de CP",
    url: "https://www.ccomptes.fr/sites/default/files/2025-04/NEB-2024-Ecologie-developpement-mobilite-durables.pdf",
  },
  jauneAides2027: {
    titre: "PLF 2027, annexe Aides publiques aux entreprises, DG Trésor : périmètre socle 59,8 Md€, périmètre élargi 166,1 Md€ en 2024",
    url: "https://www.tresor.economie.gouv.fr/Articles/54f1c35b-e6b0-4b6a-9929-1707e5c981ac/files/e0a8b1fa-faed-4809-9dc7-b06f0d1e2e0f",
  },
  voiesMoyens2026: {
    titre: "PLF 2026, Évaluation des voies et moyens, tome II, Dépenses fiscales : 89,4 Md€ en 2024, montant définitif",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf",
  },
  inseeImmigres: {
    titre: "Insee, Population immigrée et étrangère en France, données annuelles de 1921 à 2025, 4 juin 2026",
    url: "https://www.insee.fr/fr/statistiques/2381757",
  },
  dgefRapport2025: {
    titre: "Ministère de l'Intérieur, DGEF, Les étrangers en France 2025, rapport au Parlement, septembre 2026 : premiers titres p. 41, éloignements p. 65, nationalité p. 105",
    url: "https://www.immigration.interieur.gouv.fr/sites/dgef/files/medias/documents/2026-10/INTV2623196X_Rapport%20au_Parlement_2025_28sept2026.pdf",
  },
  ofpra2024: {
    titre: "OFPRA, Rapport d'activité 2024, À l'écoute du monde, annexe 1",
    url: "https://www.ofpra.gouv.fr/sites/default/files/2025-06/OFPRA_RA_2024_BD_PaP.pdf",
  },
  ofpra2025: {
    titre: "OFPRA, Rapport d'activité 2025, À l'écoute du monde, annexe 1 p. 119 (copie Vie publique)",
    url: "https://www.vie-publique.fr/files/rapport/pdf/305271.pdf",
  },
  cnda2025: {
    titre: "CNDA, Rapport d'activité 2025, p. 5 à 7 et 44 (copie Vie publique)",
    url: "https://www.vie-publique.fr/files/rapport/pdf/302561.pdf",
  },
  eurostatAsile: {
    titre: "Eurostat, migr_asyappctza, demandeurs d'asile par pays, 2025, mise à jour du 3 septembre 2026",
    url: "https://ec.europa.eu/eurostat/databrowser/view/migr_asyappctza/default/table",
  },
  eurostatPop: {
    titre: "Eurostat, demo_pjan, population au 1er janvier 2025, mise à jour du 26 novembre 2026",
    url: "https://ec.europa.eu/eurostat/databrowser/view/demo_pjan/default/table",
  },
  eurostatPib: {
    titre: "Eurostat, nama_10_gdp, PIB de la France aux prix courants : 2024, 2 935 236,2 M€ ; 2025, 2 991 055,9 M€ (provisoires), mise à jour du 27 novembre 2026",
    url: "https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table",
  },
  rapImmigration2023: {
    titre: "Rapport annuel de performances 2023, mission Immigration, asile et intégration : crédits de paiement exécutés 2022 et 2023, p. 14 et 15",
    url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/826962/file/Immigration,%20asile%20et%20integration",
  },
  rapImmigration2025: {
    titre: "Rapport annuel de performances 2025, mission Immigration, asile et intégration : crédits de paiement exécutés, p. 16 et 17 ; OFPRA, p. 43 ; ADA, p. 45 ; hébergement, p. 47",
    url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1109864/file/Immigration_asile_integration_IA.pdf",
  },
  rapSante2023: {
    titre: "Rapport annuel de performances 2023, mission Santé : programme 183 action 02 Aide médicale de l'État, crédits de paiement 2022 et 2023, p. 14",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/826995/file/Sant%C3%A9",
  },
  rapSante2025: {
    titre: "Rapport annuel de performances 2025, mission Santé : programme 183 action 02 Aide médicale de l'État, p. 14 et 79 ; bénéficiaires au 30 septembre 2025, p. 79",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1109934/file/Sante_SA.pdf",
  },
  senat792IAI: {
    titre: "Sénat, rapport n° 792 (2021-2022) sur le projet de loi de règlement 2021, tome II, annexe 16, mission Immigration, asile et intégration : exécution 2021",
    url: "https://www.senat.fr/rap/l21-792-216/l21-792-2161.pdf",
  },
  senat792Sante: {
    titre: "Sénat, rapport n° 792 (2021-2022) sur le projet de loi de règlement 2021, tome II, annexe 28, mission Santé : exécution de l'aide médicale de l'État 2019 à 2021",
    url: "https://www.senat.fr/rap/l21-792-228/l21-792-2281.pdf",
  },
  inseeNationalite: {
    titre: "Insee, acquisitions de la nationalité française, 9 juillet 2026",
    url: "https://www.insee.fr/fr/statistiques/2381644",
  },
  rapSante: {
    titre: "Rapport annuel de performances 2024, mission Santé : programme 183 action 02 Aide médicale de l'État, p. 14 et 83",
    url: "https://questions.assemblee-nationale.fr/dyn/contenu/visualisation/907006/file/Sante.pdf",
  },
  inseeEmploiImmigres: {
    titre: "Insee, Inactivité, chômage et emploi des immigrés et des descendants d'immigrés, données annuelles 2025, 22 juin 2026",
    url: "https://www.insee.fr/fr/statistiques/4195420",
  },
  ocdeIMO2021: {
    titre: "OCDE, Perspectives des migrations internationales 2021, chapitre 4, tableau 4.1, contribution budgétaire nette des personnes nées à l'étranger, 2006-2018",
    url: "https://doi.org/10.1787/4ccb6899-en",
  },
  caeFocus72: {
    titre: "Conseil d'analyse économique, Focus n° 072, L. Ragot, Immigration et finances publiques, novembre 2021",
    url: "https://cae-eco.fr/static/pdf/cae-focus072.pdf",
  },
  cepii2018: {
    titre: "CEPII, document de travail 2018-04, Chojnicki, Ragot, Sokhna, The fiscal impact of 30 years of immigration in France, avril 2018",
    url: "http://www.cepii.fr/PDF_PUB/wp/2018/wp2018-04ang.pdf",
  },
  montaigneNFPmicro: {
    titre: "Institut Montaigne, Synthèses des micro-chiffrages, Nouveau Front populaire, juillet 2024, p. 5",
    url: "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
  },
  montaigneDeplace: {
    titre: "Institut Montaigne, Législatives 2024, NFP : création d'un statut de déplacé climatique (130 M€, 87 à 173 M€)",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/creation-dun-statut-de-deplace-climatique/",
  },
  ccDecision2023863: {
    titre: "Conseil constitutionnel, décision n° 2023-863 DC du 25 janvier 2024, Loi pour contrôler l'immigration, améliorer l'intégration, §§ 94 à 96 (article 19) et article 1er",
    url: "https://www.conseil-constitutionnel.fr/decision/2024/2023863DC.htm",
  },
  senatCRA2025: {
    titre: "Sénat, rapport d'information n° 4 (2025-2026), commission des finances, Renforcer la rétention administrative, 1er octobre 2025, p. 64 et 65",
    url: "https://www.senat.fr/rap/r25-004/r25-0041.pdf",
  },
  pplDetresse2024: {
    titre: "Assemblée nationale, proposition de loi n° 2131 visant à créer un statut de détresse environnementale, É. Martin et le groupe LFI-NUPES, 30 janvier 2024",
    url: "https://www.assemblee-nationale.fr/dyn/16/textes/l16b2131_proposition-loi.pdf",
  },
  programmeRN2024: {
    titre: "Rassemblement national, Élections législatives 2024, Un projet, une méthode, p. 6, 7, 10 et 18 (copie de La Gazette des communes, archivée le 5 juillet 2024)",
    url: "https://web.archive.org/web/20240705105459id_/https://www.lagazettedescommunes.com/telechargements/2024/07/programme-rn-legislatives2024.pdf",
  },
  programmeNFP2024: {
    titre: "Nouveau Front populaire, Contrat de législature, juin 2024, p. 15, 17, 24 et 25 (copie de La France insoumise)",
    url: "https://lafranceinsoumise.fr/wp-content/uploads/2024/06/PROGRAMME-FRONT-POPULAIRE.pdf",
  },
};

export const FRANCE = {
  population: 69_082_000,
  populationAu: "1er janvier 2026",
  // Année des postes par fonction (COFOG) : la dépense et la recette de la même année, une seule année par comparaison.
  annee: COFOG_2024.annee,
  depensesPubliquesMd: APU.depenses[COFOG_2024.annee],
  recettesPubliquesMd: APU.recettes[COFOG_2024.annee],
  depensesPctPib: 57.0,
  recettesPctPib: 51.2,
  // Dépenses publiques 2024 par fonction COFOG, Md€, Insee tableau 3.301 (data/themes.js).
  fonctions: [
    { nom: "Protection sociale", detail: "retraites, famille, chômage, pauvreté", md: COFOG_2024.fonctions["10"] },
    { nom: "Santé", detail: "hôpital, soins, médicaments", md: COFOG_2024.fonctions["07"] },
    { nom: "Services généraux", detail: "fonctionnement de l'État, intérêts de la dette", md: COFOG_2024.fonctions["01"] },
    { nom: "Affaires économiques", detail: "aides aux entreprises, transports, énergie", md: COFOG_2024.fonctions["04"] },
    { nom: "Enseignement", detail: "écoles, universités", md: COFOG_2024.fonctions["09"] },
    { nom: "Défense", detail: "armées", md: COFOG_2024.fonctions["02"] },
    { nom: "Ordre et sécurité", detail: "police, justice, prisons", md: COFOG_2024.fonctions["03"] },
    { nom: "Loisirs et culture", detail: "culture, sport, cultes", md: COFOG_2024.fonctions["08"] },
    { nom: "Logement", detail: "logement et équipements collectifs", md: COFOG_2024.fonctions["06"] },
    { nom: "Environnement", detail: "déchets, eau, pollution", md: COFOG_2024.fonctions["05"] },
  ],
};

export const PROGRAMMES = {
  RN: {
    nom: "Rassemblement national",
    court: "RN",
    soldeMontaigne: 71,
    source: "montaigneRN",
    depenses: [
      ligneRetraite("RN", "depensePublique"),
      { poste: "TVA à 5,5 % sur l'énergie", md: FISCALITE.tvaEnergie.central, modele: "fiscalite", fiscalite: "tvaEnergie", mdMontaigne: MONTAIGNE.tvaEnergie.md, cat: "tva" },
      { poste: "TVA supprimée sur les produits essentiels (si forte inflation)", ...fourchette(FISCALITE.tvaEssentiels), modele: "fiscalite", fiscalite: "tvaEssentiels", mdMontaigne: MONTAIGNE.tvaEssentiels.mdSynthese, cat: "tva" },
      { poste: "Impôt sur le revenu supprimé avant 30 ans", md: FISCALITE.irMoins30.central, modele: "fiscalite", fiscalite: "irMoins30", mdMontaigne: MONTAIGNE.irMoins30.md, cat: "impotRevenu" },
      { poste: "Part fiscale complète dès le 2e enfant", md: FISCALITE.part2eEnfant.central, modele: "fiscalite", fiscalite: "part2eEnfant", mdMontaigne: MONTAIGNE.part2eEnfant.md, cat: "impotRevenu" },
      { poste: "Abattement de 120 000 € par enfant sur les successions", md: FISCALITE.successionsRn.central, modele: "fiscalite", fiscalite: "successionsRn", mdMontaigne: MONTAIGNE.successionsRn.md, cat: "impotRevenu" },
      { poste: "CVAE supprimée en 2027", md: FISCALITE.cvae.central, modele: "fiscalite", fiscalite: "cvae", mdMontaigne: MONTAIGNE.cvaeC3s.md, cat: "cotisationsEmployeurs" },
      { poste: "Transmission d'entreprise exonérée contre dix ans de détention", md: FISCALITE.dutreil.central, modele: "fiscalite", fiscalite: "dutreil", mdMontaigne: MONTAIGNE.transmissions.md, cat: "impotRevenu" },
      // Assiette non mesurée par les données officielles (dons par montant et par donateur) : chiffre Institut Montaigne, affiché comme tel.
      { poste: "Donations exonérées jusqu'à 100 000 € tous les 10 ans", md: MONTAIGNE.donationsRn.md, cat: "impotRevenu", chiffreMontaigne: true },
      { poste: "Demi-part des veuves et des veufs rétablie", md: FISCALITE.demiPartVeuves.central, modele: "fiscalite", fiscalite: "demiPartVeuves", mdMontaigne: MONTAIGNE.demiPartVeuves.md, cat: "impotRevenu" },
      // Reste « Autres mesures » de Montaigne (32,3) : chaque poste est une ligne ; il reste 0,19, retiré comme arrondi (G1, RESTE_RN).
      { poste: "Impôt sur le revenu supprimé pour les médecins retraités en activité", md: FISCALITE.medecinsCumul.central, modele: "fiscalite", fiscalite: "medecinsCumul", mdMontaigne: MONTAIGNE_RN.medecins, cat: "impotRevenu" },
      ligneResidu("prisons", "Construction de places de prison", "investissementPublic", RESIDUELS_RN, MONTAIGNE_RN),
      ligneResidu("carteVitale", "Carte Vitale biométrique", "depensePublique", RESIDUELS_RN, MONTAIGNE_RN),
      ligneResidu("chomage", "Abrogation de la réforme de l'assurance chômage de juillet 2024", "depensePublique", RESIDUELS_RN, MONTAIGNE_RN),
      // Aucune donnée officielle ne compte les couples primo-accédants chaque année : chiffre Institut Montaigne (G1).
      { poste: "PTZ transformé en subvention au 3e enfant", md: MONTAIGNE_RN.ptz3, cat: "depensePublique", chiffreMontaigne: true, source: "montaigneRNmicro", residu: "ptz3" },
      ...RN_MONTAIGNE,
    ],
    financements: [
      ligneEconomie("rsa", "RSA réservé aux étrangers ayant 5 ans de travail", MONTAIGNE_ECO.rsa, { phare: IMMIGRATION, immigration: true }),
      ligneEconomie("ame", "AME remplacée par une aide d'urgence vitale", MONTAIGNE_ECO.ame, { phare: IMMIGRATION, immigration: true }),
      // Sans paramètre dans aucun texte du parti : chiffre Institut Montaigne, affiché comme tel (docs/PHILOSOPHY.md).
      { poste: "Réforme de l'asile", md: MONTAIGNE_ECO.asile, cat: "depensePublique", phare: IMMIGRATION, immigration: true, chiffreMontaigne: true },
      // R1 : Montaigne 8 moins ses chiffres pour les postes sortis (allocations familiales, RSA, asile).
      { poste: IMMIGRATION, md: dixiemes(MONTAIGNE_ECO.immigration - MONTAIGNE.afFrancais.md - MONTAIGNE_ECO.rsa - MONTAIGNE_ECO.asile), cat: "depensePublique", phare: IMMIGRATION, immigration: true, residuel: true },
      { poste: "Allocations familiales réservées aux Français", md: FISCALITE.afFrancais.central, modele: "fiscalite", fiscalite: "afFrancais", mdMontaigne: MONTAIGNE.afFrancais.md, cat: "depensePublique", phare: true, immigration: true },
      // La synthèse Montaigne écrit 1,6 Md€ dans son texte et 2 Md€ dans son tableau.
      { ...ligneEconomie("audiovisuel", "Privatisation de l'audiovisuel public hors France Médias Monde", MONTAIGNE_ECO.audiovisuel.texte), mdTableauMontaigne: MONTAIGNE_ECO.audiovisuel.tableau },
      { poste: "Suppression des ARS", md: MONTAIGNE_ECO.ars, cat: "depensePublique", chiffreMontaigne: true },
      // R1 : Montaigne 4,4 moins ses chiffres pour les postes sortis (ARS, AME).
      { poste: "Autres économies", md: dixiemes(MONTAIGNE_ECO.autresEconomies - MONTAIGNE_ECO.ars - MONTAIGNE_ECO.ame), cat: "depensePublique", residuel: true },
    ],
  },
  NFP: {
    nom: "Nouveau Front populaire",
    court: "NFP",
    soldeMontaigne: 179,
    source: "montaigneNFP",
    depenses: [
      ligneRetraite("NFP", "depensePublique"),
      { poste: "Smic à 1 600 € net", ...fourchette(smicFP), modele: "smic", mdMontaigne: ENTREES_SMIC.montaigne.coutMd, cat: "cotisationsEmployeurs" },
      ligneRetraite("NFPindexation", "depensePublique"),
      // Le périscolaire, sans base officielle, garde la composante Montaigne, affichée comme telle (docs/PHILOSOPHY.md).
      ligneService("ecole", "Gratuité intégrale à l'école", MONTAIGNE_SP.ecole, { partMontaigne: SERVICES.ecole.periscolaire.central, partMontaigneLibelle: "activités périscolaires" }),
      ligneService("autonomie", "Garantie d'autonomie des jeunes", MONTAIGNE_SP.autonomie),
      { poste: "Indexation des salaires sur l'inflation", ...fourchette(indexationFP), modele: "fonctionpublique", mdMontaigne: MONTAIGNE_INDEXATION.md, cat: "depensePublique" },
      { poste: "Blocage des prix des produits essentiels", ...fourchette(blocage()), modele: "prix", mdMontaigne: DONNEES_PRIX.montaigne.synthese, cat: "depensePublique" },
      { poste: "AAH au niveau du Smic", md: FISCALITE.aahSmicNfp.central, modele: "fiscalite", fiscalite: "aahSmicNfp", mdMontaigne: MONTAIGNE.aahSmicNfp.md, cat: "depensePublique" },
      ligneService("cultureSport", "Culture à 1 % du PIB, sport à 1 % du budget de l'État", MONTAIGNE_SP.cultureSport),
      { poste: "Point d'indice des fonctionnaires +10 %", md: dixiemes(haussePoint(10)), modele: "fonctionpublique", mdMontaigne: MONTAIGNE_FP.pointNFP.md, cat: "depensePublique" },
      { poste: "Classes sous 19 élèves en moyenne (enseignants)", md: dixiemes(classes().md), modele: "fonctionpublique", mdMontaigne: MONTAIGNE_FP.classesNFP.md, cat: "depensePublique" },
      ligneService("creches", "500 000 places en crèche ou autre mode de garde", MONTAIGNE_SP.creches),
      { poste: "Suppression de la hausse de taxe sur l'énergie", md: FISCALITE.acciseElectricite.central, modele: "fiscalite", fiscalite: "acciseElectricite", mdMontaigne: MONTAIGNE.acciseElectricite.md, cat: "taxeCarbone" },
      { poste: "Abrogation des lois asile et immigration", md: dixiemes(ABROGATION.central) || 0, bas: dixiemes(ABROGATION.bas), haut: dixiemes(ABROGATION.haut) || 0, modele: "immigration", mdMontaigne: 1.3, cat: "depensePublique", immigration: true },
      // Nombre de demandeurs que le statut ajouterait : aucune série officielle. Chiffre Institut Montaigne, affiché comme tel.
      { poste: "Statut de déplacé climatique", md: 0.13, cat: "depensePublique", immigration: true, chiffreMontaigne: true, source: "montaigneDeplace" },
      // Reste « Autres mesures » de Montaigne (29), mesure par mesure (models/residuels.js) : sa liste fait le reste à 0,01 près.
      ligneResidu("apl", "APL revalorisées de 10 %", "depensePublique"),
      ligneResidu("logements", "200 000 logements publics par an", "investissementPublic"),
      ligneResidu("ptz", "PTZ ouvert à tous les primo-accédants", "depensePublique"),
      ligneResidu("rls", "Fin de la réduction de loyer de solidarité (HLM)", "depensePublique"),
      ligneResidu("vss", "Loi intégrale contre les violences sexistes et sexuelles", "depensePublique"),
      ligneResidu("transportsTva", "TVA à 5,5 % sur les transports en commun", "tva"),
      ligneResidu("musees", "Gratuité des musées nationaux", "depensePublique"),
      // Sans paramètre dans aucun texte du NFP : chiffre Institut Montaigne, affiché comme tel (docs/PHILOSOPHY.md).
      ...[
        ["transportsGratuite", "Gratuité ciblée dans les transports publics"],
        ["soin", "Recrutement dans le soin et le médico-social"],
        ["avancesPme", "Avances à 0 % aux PME et TPE en difficulté"],
        ["emploisAides", "Emplois aidés pour les associations"],
        ["garantieLoyers", "Garantie universelle des loyers"],
        ["bio", "Soutien au bio et à l'agroécologie"],
        ["fondsTpe", "Fonds de solidarité pour les TPE et PME"],
        ["recherche", "Loi de programmation de la recherche"],
        ["nuitHopital", "Travail de nuit et du week-end à l'hôpital"],
        ["isolation", "Isolation complète des logements"],
        ["batimentsPublics", "Rénovation des bâtiments publics", "investissementPublic"],
        ["fraude", "Recrutements contre la fraude fiscale"],
      ].map(([k, poste, cat = "depensePublique"]) => ({ poste, md: MONTAIGNE_NFP[k], cat, chiffreMontaigne: true, source: "montaigneNFPmicro" })),
    ],
    financements: [
      // Base non mesurée par les données officielles (excès entreprise par entreprise) : chiffre Institut Montaigne, affiché comme tel.
      { poste: "Taxe sur les superprofits", md: MONTAIGNE.superprofits.md, cat: "impotSocietes", phare: true, chiffreMontaigne: true },
      { poste: "Droits de succession en 17 tranches, héritage maximal de 12 M€", md: FISCALITE.successionsNfp.central, modele: "fiscalite", fiscalite: "successionsNfp", mdMontaigne: MONTAIGNE.successionsNfp.md, cat: "impotRevenu" },
      ligneRetraite("NFPcotisations", "cotisationsVieillesse"),
      // Montaigne chiffre 6,3 pour l'intéressement, la participation, l'épargne salariale (4,57) et les heures supplémentaires (1,7), sans les dividendes ;
      // la CSG progressive est dans sa fiche sur l'impôt à 14 tranches. Les deux postes valent donc 0 chez Montaigne.
      { poste: "Intéressement, participation et épargne salariale soumis à cotisations", md: FISCALITE.partageValeur.central, modele: "fiscalite", fiscalite: "partageValeur", mdMontaigne: MONTAIGNE.partageValeurHs.exemptions, cat: "cotisationsEmployeurs" },
      { poste: "Heures supplémentaires soumises à cotisations", md: FISCALITE.heuresSup.central, modele: "fiscalite", fiscalite: "heuresSup", mdMontaigne: MONTAIGNE.partageValeurHs.heuresSup, cat: "cotisationsSalaries" },
      { poste: "Dividendes soumis à cotisations", md: FISCALITE.dividendesCotisations.central, modele: "fiscalite", fiscalite: "dividendesCotisations", mdMontaigne: 0, cat: "csg" },
      { poste: "CSG progressive", md: FISCALITE.csgProgressive.central, modele: "fiscalite", fiscalite: "csgProgressive", mdMontaigne: 0, cat: "csg" },
      { poste: "Impôt sur le revenu à 14 tranches", md: FISCALITE.ir14Tranches.central, modele: "fiscalite", fiscalite: "ir14Tranches", mdMontaigne: MONTAIGNE.ir14Tranches.md, cat: "impotRevenu" },
      { poste: "ISF avec volet climatique", md: FISCALITE.isfClimat.central, modele: "fiscalite", fiscalite: "isfClimat", mdMontaigne: MONTAIGNE.isfClimat.md, cat: "impotRevenu" },
      { poste: "Fin de la flat tax", md: FISCALITE.finFlatTax.central, modele: "fiscalite", fiscalite: "finFlatTax", mdMontaigne: MONTAIGNE.finFlatTax.md, cat: "impotRevenu" },
      // Sans paramètre dans aucun texte du parti : chiffre Institut Montaigne, affiché comme tel (docs/PHILOSOPHY.md).
      { poste: "Rétablissement de l'exit tax", md: MONTAIGNE.exitTax.md, cat: "impotRevenu", chiffreMontaigne: true },
      // Paramètres déposés (I-2395), assiette non mesurée par les données officielles : chiffre Institut Montaigne, affiché comme tel.
      { poste: "Taxe sur les transactions financières", md: MONTAIGNE.ttf.md, cat: "impotRevenu", chiffreMontaigne: true },
      { poste: "Surcotisation des hauts salaires", md: FISCALITE.surcotisation.central, modele: "fiscalite", fiscalite: "surcotisation", mdMontaigne: MONTAIGNE.surcotisation.md, cat: "cotisationsVieillesse" },
      // Aucun texte du parti ne donne de taux : chiffre Institut Montaigne (repris du chiffre du NFP lui-même), affiché comme tel.
      { poste: "Taxe kilométrique sur produits importés", md: MONTAIGNE.taxeKilometrique.md, cat: "tva", chiffreMontaigne: true },
    ],
  },
};

// Un financement dont la valeur centrale est un coût net passe en dépense, en coût positif : la part encaissée ρ
// (models/montecarlo.js) ne s'applique qu'aux recettes. Une dépense dont la valeur centrale est une économie nette
// passe en financement, en économie positive, comme les économies du RN. Même règle pour chaque ligne des deux programmes.
const inverse = (x) => ({ ...x, md: -x.md, ...("bas" in x ? { bas: -x.haut, haut: -x.bas } : {}) });
export function reclasser(p) {
  const depenses = p.depenses.filter((x) => x.md >= 0);
  const financements = p.financements.filter((x) => x.md >= 0);
  for (const f of p.financements.filter((x) => x.md < 0)) depenses.push({ ...inverse(f), coutNet: true });
  for (const d of p.depenses.filter((x) => x.md < 0)) financements.push({ ...inverse(d), economieNette: true });
  p.depenses = depenses;
  p.financements = financements;
  return p;
}
for (const p of Object.values(PROGRAMMES)) reclasser(p);

// Totaux : somme des postes (principe 1).
for (const p of Object.values(PROGRAMMES)) {
  const somme = (postes) => postes.reduce((t, x) => t + x.md, 0);
  p.depensesMd = somme(p.depenses);
  p.financementsMd = somme(p.financements);
}
