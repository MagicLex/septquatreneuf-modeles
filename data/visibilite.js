// Données de l'article sur le vrai rendu plus visible (models/visibilite.js, models/saillance.js).
// Les citations des rapports VIGINUM sont dans visibilite-cas.json, mot pour mot, avec leur page ;
// desinfo/verifier.py vérifie chacune sur le PDF. Même corpus et même règle d'inclusion que
// l'article sur les fausses informations (INCLUSION dans data/desinfo.js) : un rapport entre ici
// s'il dit, avec ses mots, qu'un fait, un événement ou un contenu réel a été amplifié ou instrumentalisé.

export const RECHERCHE = {
  termes: ["faits réels", "fait d'actualité", "décontextualis", "sortis de leur contexte", "malinformation", "médias légitimes", "opportunis", "punaise"],
  rapports: 15,
};

// Écartés, avec la raison.
export const ECARTES = [
  { sujet: "Punaises de lit, automne 2023", raison: "« punaise » ne figure dans aucun des 15 rapports VIGINUM : aucun rapport n'attribue l'épisode. La base de l'Anses (11 % des ménages infestés de 2017 à 2022, avis du 3 juillet 2023, p.6) est un stock sur cinq ans, pas une série." },
  { sujet: "Rapports FIMI du SEAE", raison: "Ils comptent des incidents sans séparer les contenus vrais." },
];

// Pourquoi les homicides passent en premier parmi les bases.
export const COMPLETUDE = {
  texte: "Les homicides sont des crimes dont la police et la gendarmerie ont quasi-systématiquement connaissance.",
  page: 1,
  source: "SSMSI, Insécurité et délinquance en 2022 : bilan statistique, fiche 1, Homicides",
  url: "https://www.interieur.gouv.fr/content/download/135705/1074821/file/SSMSI_Bilan_annuel_2022_Fiche%201_Homicide.pdf",
  archive: "https://web.archive.org/web/20241209061807/https://www.interieur.gouv.fr/content/download/135705/1074821/file/SSMSI_Bilan_annuel_2022_Fiche%201_Homicide.pdf",
  autres: {
    texte: "la propension à déposer plainte a un impact sur le niveau de la délinquance enregistrée.",
    page: 5,
    source: "SSMSI, Bases statistiques communale, départementale et régionale de la délinquance enregistrée, documentation, juillet 2026",
    url: "https://static.data.gouv.fr/resources/bases-statistiques-communale-departementale-et-regionale-de-la-delinquance-enregistree-par-la-police-et-la-gendarmerie-nationales/20260709-120136/fichier-metadonnees-data-gouv-geographie-delinquance-juillet2026.pdf",
  },
};

// Études. lu : ce que 749 a lu, texte intégral ou résumé de l'éditeur. reproduction : ce que 749 en refait.
export const ETUDES = [
  { cle: "wardle2017", auteurs: "Wardle, Derakhshan", titre: "Information Disorder: Toward an interdisciplinary framework for research and policy making", venue: "Conseil de l'Europe, DGI(2017)09", annee: 2017, url: "https://firstdraftnews.com/wp-content/uploads/2017/11/PREMS-162317-GBR-2018-Report-de%CC%81sinformation-1.pdf", evaluation: "rapport commandé, non évalué par les pairs", lu: "texte intégral", citation: "Mal-information. Information that is based on reality, used to inflict harm on a person, organization or country.", page: 20, reproduction: "définition" },
  { cle: "mccombs1972", auteurs: "McCombs, Shaw", titre: "The Agenda-Setting Function of Mass Media", venue: "Public Opinion Quarterly 36(2)", annee: 1972, doi: "10.1086/267990", lu: "texte intégral", constat: "corrélation de +0,967 entre l'insistance des médias sur un thème et l'importance que les électeurs lui donnent (Chapel Hill, 1968, 100 électeurs)", page: 180, reproduction: "cité, non reproduit : les données de 1968 ne sont pas publiques" },
  { cle: "luo2019", auteurs: "Luo, Burley, Moe, Sui", titre: "A Meta-Analysis of News Media's Public Agenda-Setting Effects, 1972-2015", venue: "Journalism & Mass Communication Quarterly 96(1)", annee: 2019, doi: "10.1177/1077699018804500", lu: "résumé", constat: "taille d'effet moyenne de 0,487 sur 67 études", reproduction: "cité, non reproduit" },
  { cle: "lowry2003", auteurs: "Lowry, Nio, Leitner", titre: "Setting the Public Fear Agenda: A Longitudinal Analysis of Network TV Crime Reporting, Public Perceptions of Crime, and FBI Crime Statistics", venue: "Journal of Communication 53(1)", annee: 2003, doi: "10.1111/j.1460-2466.2003.tb03005.x", lu: "résumé", constat: "États-Unis, 1978 à 1998 : la part des Américains qui citent le crime comme premier problème passe de 5 % en mars 1992 à 52 % en août 1994 ; la couverture du crime par les journaux télévisés explique près de quatre fois plus de variance que les taux du FBI", reproduction: "cité, non reproduit : le codage des journaux américains n'est pas public. Le plan est refait sur des données françaises (modele-saillance)" },
  { cle: "rogers2017", auteurs: "Rogers, Zeckhauser, Gino, Norton, Schweitzer", titre: "Artful paltering: The risks and rewards of using truthful statements to mislead others", venue: "Journal of Personality and Social Psychology 112(3)", annee: 2017, doi: "10.1037/pspi0000081", lu: "résumé", citation: "Paltering is the active use of truthful statements to convey a misleading impression", reproduction: "définition" },
  { cle: "allen2024", auteurs: "Allen, Watts, Rand", titre: "Quantifying the impact of misinformation and vaccine-skeptical content on Facebook", venue: "Science 384(6699)", annee: 2024, doi: "10.1126/science.adk3451", lu: "prépublication en texte intégral (OSF), résumé de Science", chiffres: { fois: 46, partVuesSignalees: 0.003, vues: 2.7e9 }, constat: "États-Unis, Facebook, trois premiers mois de la vaccination contre le Covid-19 : les contenus sceptiques non signalés par les vérificateurs ont eu un effet estimé 46 fois plus grand que les fausses informations signalées sur l'intention de se faire vacciner ; les fausses informations signalées ont reçu 0,3 % des 2,7 milliards de vues", reproduction: "cité, non reproduit : les vues viennent de données de Facebook, et la déclaration de disponibilité des données de Science n'a pas pu être lue (page refusée)" },
  { cle: "starbird2019", auteurs: "Starbird, Arif, Wilson", titre: "Disinformation as Collaborative Work", venue: "Proc. ACM HCI 3 (CSCW)", annee: 2019, doi: "10.1145/3359229", lu: "texte intégral", citation: "blending misleading rhetoric with accurate and inaccurate content", reproduction: "constat qualitatif" },
  { cle: "arif2018", auteurs: "Arif, Stewart, Starbird", titre: "Acting the Part: Examining Information Operations Within #BlackLivesMatter Discourse", venue: "Proc. ACM HCI 2 (CSCW)", annee: 2018, doi: "10.1145/3274289", lu: "texte intégral", constat: "29 comptes de l'Internet Research Agency dans le graphe des retweets : 22 dans le camp pro-#BlackLivesMatter, 7 dans le camp opposé", reproduction: "décompte lu sur la figure du réseau, non recalculé" },
  { cle: "linvill2020", auteurs: "Linvill, Warren", titre: "Troll Factories: Manufacturing Specialized Disinformation on Twitter", venue: "Political Communication 37(4)", annee: 2020, doi: "10.1080/10584609.2020.1718257", lu: "résumé", constat: "cinq classes de comptes de l'Internet Research Agency, dont une qui relaie des nouvelles locales réelles (News Feed)", reproduction: "constat qualitatif" },
  { cle: "keller2020", auteurs: "Keller, Schoch, Stier, Yang", titre: "Political Astroturfing on Twitter: How to Coordinate a Disinformation Campaign", venue: "Political Communication 37(2)", annee: 2020, doi: "10.1080/10584609.2019.1661888", lu: "résumé", constat: "Corée du Sud, 2012, comptes du service de renseignement (NIS) connus par les dossiers judiciaires : ils se distinguent par les traces de leur coordination", reproduction: "méthode, non appliquée ici" },
  { cle: "pacheco2021", auteurs: "Pacheco, Hui, Torres-Lugo, Truong, Flammini, Menczer", titre: "Uncovering Coordinated Networks on Social Media: Methods and Case Studies", venue: "Proc. ICWSM 15(1)", annee: 2021, doi: "10.1609/icwsm.v15i1.18075", lu: "texte intégral", constat: "réseaux de coordination repérés par identités, images, suites de mots-dièse, retweets ou horaires, sur cinq cas", reproduction: "méthode, non appliquée ici" },
  { cle: "vargo2018", auteurs: "Vargo, Guo, Amazeen", titre: "The agenda-setting power of fake news", venue: "New Media & Society 20(5)", annee: 2018, doi: "10.1177/1461444817712086", lu: "résumé", constat: "les sites de fausses nouvelles n'ont pas de pouvoir excessif sur l'agenda ; ils sont liés aux médias partisans", reproduction: "cité, non reproduit" },
  { cle: "granger1974", auteurs: "Granger, Newbold", titre: "Spurious regressions in econometrics", venue: "Journal of Econometrics 2(2)", annee: 1974, doi: "10.1016/0304-4076(74)90034-7", lu: "résumé", constat: "deux séries à tendance donnent une corrélation de niveaux sans portée : on estime sur les variations", reproduction: "méthode appliquée (modele-saillance)" },
];
