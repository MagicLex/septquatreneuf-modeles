// Données du modèle de retraites (models/retraites.js). Md€ courants sauf mention.
// Chaque valeur porte sa source dans SOURCES_RETRAITES. Un triplet { bas, central, haut }
// marque une valeur incertaine ; la page du modèle publie la fourchette.

export const SOURCES_RETRAITES = {
  cor2026: {
    titre: "COR, Évolutions et perspectives des retraites en France, rapport annuel, juin 2026",
    url: "https://www.cor-retraites.fr/sites/default/files/2026-07/RA_2026_def.pdf",
  },
  cor2026Donnees: {
    titre: "COR, rapport annuel 2026, données de la partie 2, figure 2.6 (dépenses par régime en % du PIB, 2025)",
    url: "https://www.cor-retraites.fr/sites/default/files/2026-06/Donn%C3%A9es_RA2026_P2.xlsx",
  },
  etudeImpact2023: {
    titre: "Étude d'impact du PLFRSS 2023, articles 7 à 13, janvier 2023 (modèle Prisme de la Cnav)",
    url: "https://www.assemblee-nationale.fr/dyn/16/textes/l16b0760_etude-impact",
  },
  rendement2030: {
    titre: "Comité de suivi des retraites, dixième avis, 13 juillet 2023, p. 34, citant le rapport « Pour nos retraites », tableau 29",
    url: "https://www.vie-publique.fr/files/rapport/pdf/292480.pdf",
  },
  lfss2026: {
    titre: "Loi n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026, article 105 (suspension de la réforme de 2023)",
    url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000053265456",
  },
  drees2016: {
    titre: "Drees, Les réformes des retraites de 2010 à 2015, Dossiers de la Drees n° 9, décembre 2016, figure 7 p. 181 (modèle Trajectoire)",
    url: "https://drees.solidarites-sante.gouv.fr/sites/default/files/2020-08/dd9.pdf",
  },
  drees2025: {
    titre: "Drees, Les retraités et les retraites, édition 2025, fiches 02, 08 et 17, 31 juillet 2025",
    url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse-documents-de-reference/250731_PANORAMAS-retraites",
  },
  corCnav2024: {
    titre: "COR, séance plénière du 14 mars 2024, document 8, p. 1, note 6 : projection de la Cnav, carrières longues de 10 à 15 % des départs pour les générations des années 1960",
    url: "https://www.cor-retraites.fr/sites/default/files/2024-03/Doc_08_Carri%C3%A8re_longue_dur%C3%A9e.pdf",
  },
  corSRE2024: {
    titre: "COR, séance plénière du 14 mars 2024, document 11 (DGFiP, SRE, modèle Pablo), tableau 2 : part des affiliés de la fonction publique d'État ayant validé 4 ou 5 trimestres avant 20 ans",
    url: "https://www.cor-retraites.fr/sites/default/files/2024-03/Doc_11_RACL_FPE.pdf",
  },
  ccomptes2025: {
    titre: "Cour des comptes, Situation financière et perspectives du système de retraites, février 2025, graphique 33 p. 74, tableau 7 p. 75, note 132, tableau 12 p. 93 et annexe 3, tableau 13 p. 94 et graphique 38 p. 95 (modèle Prisme de la Cnav)",
    url: "https://www.vie-publique.fr/files/rapport/pdf/297428.pdf",
  },
  ccomptes2026: {
    titre: "Cour des comptes, La sécurité sociale 2026, rapport sur l'application des lois de financement de la sécurité sociale, 27 mai 2026, chapitre IX, tableau 29",
    url: "https://www.ccomptes.fr/sites/default/files/2026-05/20260527-RALFSS-2026_0.pdf",
  },
  minimaSociaux2025: {
    titre: "Drees, Minima sociaux et prestations sociales, édition 2025, fiches 23 (RSA) et 28 (minimum vieillesse)",
    url: "https://drees.solidarites-sante.gouv.fr/publications-documents-de-reference/panoramas-de-la-drees/minima-sociaux-et-prestations-sociales",
  },
  aspa2026: {
    titre: "Ministère des Solidarités, Allocation de solidarité aux personnes âgées, montants au 1er janvier 2026",
    url: "https://solidarites.gouv.fr/allocation-de-solidarite-aux-personnes-agees-aspa",
  },
  inseePauvrete: {
    titre: "Insee, L'essentiel sur la pauvreté, 9 juillet 2026 : seuil de pauvreté à 60 % du niveau de vie médian, 2024",
    url: "https://www.insee.fr/fr/statistiques/5759045",
  },
  er1328: {
    titre: "Drees, Études et résultats n° 1328, février 2025, passage des minima sociaux à la retraite",
    url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats",
  },
  resf2027: {
    titre: "Rapport économique, social et financier, PLF 2027, octobre 2026, tableaux 1 et 2 (PIB, SMPT, prix hors tabac)",
    url: "https://www.budget.gouv.fr/documentation/documents-budgetaires-lois/exercice-2027/plf-2027",
  },
  raa2026: {
    titre: "Rapport d'avancement annuel, avril 2026, annexe 3 (prix hors tabac 2026)",
    url: "https://www.tresor.economie.gouv.fr/Articles/2026/04/22/rapport-d-avancement-annuel-2026",
  },
  inseePib2025: {
    titre: "Insee Première n° 2105, 29 mai 2026 : PIB 2025, 2 991,1 Md€",
    url: "https://www.insee.fr/fr/statistiques/fichier/version-html/9004289/ip2105.pdf",
  },
  revalo2025: {
    titre: "Cnav, circulaire 2024-39 du 23 décembre 2024 : revalorisation de 2,2 % au 1er janvier 2025 (art. L161-25 CSS)",
    url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2024_39_23122024.pdf",
  },
  revalo2026: {
    titre: "Cnav, circulaire 2025-29 du 22 décembre 2025 : revalorisation de 0,9 % au 1er janvier 2026",
    url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_29_22122025.pdf",
  },
  smicExperts: {
    titre: "Groupe d'experts sur le Smic, rapport 2024, note 30 : 1 % de Smic rehausse les salaires de base de 0,08 % en moyenne",
    url: "https://www.strategie-plan.gouv.fr/files/2025-02/smic-rapport-2024-11decembre15h45_vdef_complet.pdf",
  },
  smicNet: {
    titre: "Service-public.fr, Smic (F2300) : 1 477,93 € net au 1er juin 2026, décret n° 2026-1082 : +1,6 % au 1er décembre 2026",
    url: "https://entreprendre.service-public.gouv.fr/vosdroits/F2300",
  },
  inseeSalaires: {
    titre: "Insee Première n° 2079, octobre 2025 : salaire moyen brut en EQTP dans le privé en 2024, 3 602 € par mois",
    url: "https://www.insee.fr/fr/statistiques/8657156",
  },
  inseePop: {
    titre: "Insee, POP3, population au 1er janvier 2026 par âge détaillé, France métropolitaine",
    url: "https://www.insee.fr/fr/statistiques/fichier/8999013/3_Pop1janv_age.xlsx",
  },
  insee2017: {
    titre: "Insee Analyses n° 30, janvier 2017 (Dubois, Koubi) : effet de la réforme de 2010 sur l'emploi à 60 ans, figure 3",
    url: "https://www.insee.fr/fr/statistiques/2546882",
  },
  rabateRochut2017: {
    titre: "Rabaté et Rochut, « Employment and Substitution Effects of Raising the Statutory Eligibility Age in France », PSE Working Paper n° 2017-46 (document de travail), p. 31 et tableau 10 : réforme de 2010, environ 20 % des économies dépensés par les autres assurances sociales. Version publiée : Journal of Pension Economics and Finance 19(3), 2020, dont le texte n'a pas été lu",
    url: "https://shs.hal.science/halshs-01622346",
  },
  cor2015: {
    titre: "COR, séance plénière du 27 mai 2015, document 13 : l'âge légal à 62 ans recule l'âge de départ de 11 mois (femmes) et 6 mois (hommes), génération 1980",
    url: "https://www.cor-retraites.fr/sites/default/files/2019-06/doc-2795.pdf",
  },
  urssaf2026: {
    titre: "Urssaf, taux de cotisations du secteur privé au 1er janvier 2026 ; service-public.fr F2302 (CSG, CRDS)",
    url: "https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html",
  },
  csgRetraites: {
    titre: "Service-public.fr, CSG, CRDS et Casa sur les pensions de retraite (taux plein 8,3 %, 0,5 %, 0,3 % ; taux médian 6,6 %)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2971",
  },
  montaigneRN: {
    titre: "Institut Montaigne, Législatives 2024, RN : abroger la réforme des retraites, 40 annuités avant 20 ans",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/abroger-la-reforme-des-retraites-et-pour-ceux-ayant-commence-a-travailler-avant-20-ans-partir-a-40-annuites-de-cotisations",
  },
  montaigneNFP: {
    titre: "Institut Montaigne, Législatives 2024, NFP : abroger la réforme, retraite à 60 ans, minimum contributif au Smic",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/abroger-la-reforme-des-retraites-restaurer-la-retraite-a-60-ans-en-prenant-en-compte-le-rsa-en-portant-le-minimum-contributif-au-smic",
  },
  montaigneIndexation: {
    titre: "Institut Montaigne, Législatives 2024, NFP : indexer les pensions de retraites sur les salaires",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/indexer-les-pensions-de-retraites-sur-les-salaires",
  },
  nupesAS4145: {
    titre: "Assemblée nationale, PLFRSS pour 2023 (n° 760), amendement AS4145 (LFI-NUPES), 26 janvier 2023 : « ramener l'âge légal de départ à la retraite à 60 ans pour 40 annuités »",
    url: "https://www.assemblee-nationale.fr/dyn/16/amendements/0760/CION-SOC/AS4145",
  },
  nupes7465: {
    titre: "Assemblée nationale, PLFRSS pour 2023 (n° 760), amendement n° 7465 (LFI-NUPES), 1er février 2023 : « 60 ans pour 40 annuités »",
    url: "https://www.assemblee-nationale.fr/dyn/16/amendements/0760/AN/7465",
  },
  nupes9748: {
    titre: "Assemblée nationale, PLFRSS pour 2023 (n° 760), amendement n° 9748 (LFI-NUPES), 2 février 2023 : « 60 ans pour 40 annuités »",
    url: "https://www.assemblee-nationale.fr/dyn/16/amendements/0760/AN/9748",
  },
  nupes16738: {
    titre: "Assemblée nationale, PLFRSS pour 2023 (n° 760), amendement n° 16738 (Écologiste-NUPES), 2 février 2023 : « 60 ans, équivalent à 40 annuités »",
    url: "https://www.assemblee-nationale.fr/dyn/16/amendements/0760/AN/16738",
  },
  montaigneCotisations: {
    titre: "Institut Montaigne, Synthèses des micro-chiffrages, Nouveau Front populaire, juillet 2024, p. 15 (une fiche pour la hausse de 0,25 point et pour les cotisations sur dividendes et participation)",
    url: "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
  },
  amendementAS1628: {
    titre: "Assemblée nationale, PLFSS 2026, amendement AS1628, groupe La France insoumise - NFP, 24 octobre 2025, exposé sommaire",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/1907/CION-SOC/AS1628.pdf",
  },
  amendement1046: {
    titre: "Assemblée nationale, PLFSS 2026, amendement n° 1046, groupe La France insoumise - NFP, 30 octobre 2025, exposé sommaire",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/1907/AN/1046.pdf",
  },
  amendement1545: {
    titre: "Assemblée nationale, PLFSS 2026, amendement n° 1545, groupe La France insoumise - NFP, 31 octobre 2025, exposé sommaire",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/1907/AN/1545.pdf",
  },
  urssafMasse: {
    titre: "Urssaf, open data, Masse salariale trimestrielle du secteur privé, France entière (ms_t_60j_brut), mise à jour du 27 novembre 2026",
    url: "https://open.urssaf.fr/explore/dataset/masse-salariale-du-secteur-prive-france-entiere/",
  },
  msaBilan2025: {
    titre: "CCMSA, Régime des salariés agricoles, Bilan démographique et financier en 2025, juin 2026 : masse salariale 28,1 Md€ (provisoire)",
    url: "https://statistiques.msa.fr/wp-content/uploads/2026/06/Bilan-demographique-et-financier-SA-2025.pdf",
  },
  ccss2015: {
    titre: "Commission des comptes de la sécurité sociale, Résultats 2014, prévisions 2015 et 2016, septembre 2015, p. 38 (valeur du point de cotisation déplafonnée) et p. 51 (tableau 3)",
    url: "https://www.vie-publique.fr/files/rapport/pdf/154000674.pdf",
  },
  bozio2025: {
    titre: "Bozio, Breda, Grenet, Does Tax-Benefit Linkage Matter for the Incidence of Social Security Contributions?, Review of Economic Studies, 2025 (IZA DP 12502, 2019)",
    url: "https://docs.iza.org/dp12502.pdf",
  },
  cnav2026: {
    titre: "Cnav, circulaire 2026-07 du 5 mars 2026 : âge légal et durée d'assurance des assurés nés à compter du 1er septembre 1961, retraites prenant effet à compter du 1er septembre 2026 (LFSS 2026, art. 105), p. 3 et 6",
    url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2026_07_05032026.pdf",
  },
  repss2025: {
    titre: "DSS, Rapport d'évaluation des politiques de sécurité sociale, annexe 1 Financement, PLACSS 2025, fiche 1.4.1, p. 32 : point de cotisation vieillesse plafonnée 6,3 Md€, déplafonnée 7,3 Md€ en 2025 (régime général)",
    url: "https://www.securite-sociale.fr/files/live/sites/SSFR/files/medias/PLACSS/2025/PLACSS%202025%20Annexe%201%20-%20REPSS%20Financement%202026.pdf",
  },
  bozio2019Lie: {
    titre: "Bozio, Breda, Grenet, IZA DP 12502, juillet 2019, tableau 3 p. 44 et p. 24 : réforme 1 (cotisation Arrco, lien fort entre cotisation et droit), passage sur les salaires 1,06 (écart-type 0,335) à t0 + 9, 0,91 sans tendances individuelles",
    url: "https://docs.iza.org/dp12502.pdf",
  },
  msaRetraites2025: {
    titre: "MSA, Tableau de bord, les retraites du régime des non-salariés agricoles au 31 décembre 2025, septembre 2026, p. 4, 7, 8 et 9 (complément différentiel de RCO à 85 % du Smic net agricole, loi n° 2020-839)",
    url: "https://statistiques.msa.fr/wp-content/uploads/2026/09/TB-retraites-NSA-T4-2025-stock.pdf",
  },
  montaigneReperes2027: {
    titre: "Institut Montaigne, Les Repères de Montaigne, présidentielle 2027, lu le 29 novembre 2026 : aucun chiffrage d'un programme ou d'une mesure de parti ; chiffrage des candidats annoncé pour le premier trimestre 2027 (communiqué du 6 octobre 2026)",
    url: "https://www.institutmontaigne.org/presidentielle-2027/les-reperes-de-montaigne/",
  },
  plfss2027: {
    titre: "Projet de loi de financement de la sécurité sociale pour 2027, n° 3211, 1er octobre 2026, annexe : rapport décrivant les prévisions de recettes et les objectifs de dépenses par branche, 2027 à 2030, branche vieillesse",
    url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3211_projet-loi",
  },
};

const PIB2027 = 3135;
const smpt = { 2025: 0.02, 2026: 0.02, 2027: 0.027 };
const croissanceSalaires = (1 + smpt[2025]) * (1 + smpt[2026]) * (1 + smpt[2027]);

export const DONNEES = {
  // Année chiffrée : l'horizon de data/programmes.js.
  annee: 2027,
  // PIB nominal, Md€ : 2025 observé (inseePib2025), 2026 et 2027 prévus (resf2027, tableau 1 p. 188).
  pib: { md2025: 2991.1, md2026: 3051, md2027: PIB2027 },

  // Réforme de 2023, tout le système de retraite (etudeImpact2023, art. 7 « Impact financier global ») :
  // 3,3 Md€ en 2024, 5,3 en 2025, 7,5 en 2026 ; 17,7 en 2030 (rendement2030).
  // 2027 : de la tendance 2024 à 2026 (+2,1 par an) à l'interpolation vers 2030.
  reforme2023: {
    rendements: { 2024: 3.3, 2025: 5.3, 2026: 7.5, 2030: 17.7 },
    rendement2027: { bas: 9.6, central: 7.5 + (17.7 - 7.5) / 4, haut: 7.5 + (17.7 - 7.5) / 4 },
    // Mesures d'accompagnement en 2026 (etudeImpact2023) : art. 8 départs anticipés 1,6 ;
    // art. 10 minimum de pension +100 € et AVPF 1,56 ; art. 13 retraite progressive 0,16 et cumul 0,24 ;
    // art. 11 stages 0,031 ; Aspa 0,01. 5,9 en 2030 (rendement2030).
    accompagnement2026: 1.6 + 1.56 + 0.16 + 0.24 + 0.031 + 0.01,
    accompagnement2030: 5.9,
  },
  // Suspension votée en LFSS 2026 (lfss2026, art. 105) : 1,8 Md€ par an en moyenne jusqu'en 2032 (cor2026, synthèse p. 11).
  suspension: { md: 1.8 },

  // Réforme de 2010, solde des régimes hors fonction publique et régimes spéciaux, points de PIB (drees2016, figure 7).
  // horsChamp : FPE, CNRACL et régimes spéciaux, 3,763 % du PIB sur 10,315 % pour les autres régimes en 2025
  // (cor2026Donnees) ; hypothèse 749 : même effet relatif (haut), moitié (bas).
  reforme2010: {
    age62: { 2020: 0.62, 2030: 0.52 },
    age67: { 2020: 0.11, 2030: 0.14 },
    duree2014: { 2020: 0, 2030: 0.14 },
    horsChamp: { bas: 0.5 * (3.763 / 10.315), central: 3.763 / 10.315, haut: 3.763 / 10.315 },
  },

  // Part d'une génération qui partirait par la voie RN (commencé avant 20 ans, 40 annuités), générations qui partent
  // en 2027. Projection Cnav (corCnav2024) : carrières longues « de l'ordre de 10-15 % parmi les générations nées
  // dans les années 1960 » ; centre de l'intervalle. Haut : part des affiliés FPE avec 4 ou 5 trimestres avant 20 ans,
  // génération 1965, 19,8 % (corSRE2024, tableau 2 : 1963 30,4 %, 1964 26,0 %, 1966 15,2 %, 1967 10,8 %).
  carrieresLongues: {
    partAvant20: { bas: 0.1, central: 0.125, haut: 0.198 },
    sreParGeneration: { 1963: 0.304, 1964: 0.26, 1965: 0.198, 1966: 0.152, 1967: 0.108 },
    // Part des départs en carrière longue des générations 1953 à 1957 (drees2025, fiche 17), comparée à s sur la page.
    generations1953a1957: 0.23,
  },

  // Durée requise ramenée à 160 trimestres pour la voie RN : borne haute seulement. Un départ en carrière longue
  // exige toute la durée requise et se fait au taux plein (CSS L351-1-1, D351-1-1) : une durée plus courte n'avance
  // que la date de départ, déjà payée par le terme d'âge. Le haut de fourchette ajoute l'effet de la Cour (ccomptes2025,
  // modèle Prisme de la Cnav) : durée réduite d'un an, dépenses tous régimes en 2027, lues sur le graphique 33 p. 74
  // (0,8 à 1,1 Md€ 2024, haut retenu), mis à l'échelle de 171 à 160 trimestres (linéaire : hypothèse 749).
  // Tableau 7 p. 75, 2035 : dépenses A 3,1, autres recettes publiques C 3,2 Md€.
  dureeRN: {
    trimestresLoi: 171,
    trimestresRN: 160,
    depenses2027Md2024: { bas: 0.8, central: 0.95, haut: 1.1 },
    cour2035: { A: 3.1, B: 0.8, C: 3.2 },
  },

  // Durée requise réduite d'un trimestre, effet de la Cour (ccomptes2025, annexe 3, modèle Prisme de la Cnav) : dès la
  // génération 1964, « qui part en retraite en 2027 », solde tous régimes (cotisations comprises), lu sur le graphique 38
  // p. 95 : 0,41 Md€ 2024 en 2027 (0,35 à 0,45), environ 1,0 en 2035. Sert à tout trimestre de durée, pour chaque parti.
  courTrimestre: {
    solde2027Md2024: { bas: 0.35, central: 0.41, haut: 0.45 },
    solde2035Md2024: 1.0,
  },

  // « 42 annuités pour les autres » : 168 trimestres. Sans la réforme de 2023, la loi de 2014 requiert 169 trimestres
  // pour les générations 1964 à 1966 (ccomptes2025, p. 73 et tableau 12 p. 93) ; en 2027, les autres partent à 62 ans
  // (générations 1964 et 1965) : un trimestre.
  dureeAutres: {
    trimestresLoi: 169,
    trimestresRN: 168,
    generations2027: [1964, 1965],
    // Loi de 2014 : 170 trimestres de la génération 1967 à 1969, qui a 62 ans en 2029.
    generationSuivante: { generation: 1967, trimestres: 170 },
  },

  // NFP, durée : le programme renvoie « le nombre d'annuités associées » à une conférence ; les amendements des députés
  // NUPES au PLFRSS 2023 (nupesAS4145, nupes7465, nupes9748, nupes16738) la fixent à 40 annuités, 160 trimestres, pour tous.
  // En 2027, les générations 1965 à 1967 ont 60 à 62 ans ; la loi de 2014 leur demande 169 ou 170 trimestres (ccomptes2025,
  // tableau 12 p. 93). Bas : 0 trimestre, la durée n'étant pas fixée par le programme lui-même.
  dureeNFP: {
    trimestres2014: { 1965: 169, 1966: 169, 1967: 170 },
    trimestresNFP: 160,
  },

  // Minimum contributif (Cnav) : 4 686 000 bénéficiaires en 2023 (ccomptes2026) ; 42 % ont une carrière complète
  // (drees2025, fiche 08, tableau 3, génération 1953). Pension totale d'un bénéficiaire à carrière complète, € bruts
  // par mois au 1er janvier 2025 : au moins le Mico majoré (893,65 €), au plus le seuil d'écrêtement (1 394,86 €)
  // (drees2025, fiche 08 p. 75) ; centre de l'intervalle en valeur centrale (hypothèse 749).
  mico: {
    beneficiairesCarriereComplete: 4_686_000 * 0.42,
    pensionTotale2025: { bas: 893.65, central: (893.65 + 1394.86) / 2, haut: 1394.86 },
    majore2025: 893.65,
    base2025: 747.69,
  },
  // Prélèvements sur une pension, pour passer de 1 600 € nets à un montant brut (csgRetraites) :
  // CSG 8,3 % + CRDS 0,5 % + Casa 0,3 % au taux plein ; 6,6 % + 0,5 % + 0,3 % au taux médian.
  prelevementsRetraites: { taux: { bas: 0.074, central: 0.091, haut: 0.091 } },
  // Smic du programme NFP, € nets par mois.
  smicNFP: { net: 1600 },

  // Minimum vieillesse : 752 800 bénéficiaires fin 2024, 77 % seuls (minimaSociaux2025, fiche 28) ;
  // plafonds au 1er janvier 2026 : 1 043,59 € seul, 1 620,18 € en couple (aspa2026). Les couples sont comptés
  // comme deux bénéficiaires (hypothèse 749). Seuil de pauvreté 2024 : 1 337 € par mois (inseePauvrete),
  // porté en 2027 avec le SMPT (resf2027) ; bas : sans actualisation.
  aspa: {
    groupes: [
      { nom: "seul", n: 752_800 * 0.77, uc: 1, plafond2026: 1043.59 },
      { nom: "couple", n: (752_800 * 0.23) / 2, uc: 1.5, plafond2026: 1620.18 },
    ],
    seuilPauvrete2024: 1337,
    seuilPauvrete2027: { bas: 1337 * (1 + smpt[2025]), central: 1337 * croissanceSalaires, haut: 1337 * croissanceSalaires },
  },

  // RSA compté en trimestres, pour les pensions liquidées en 2027 : 781 000 nouveaux retraités par an
  // (drees2025, fiche 02, 2023) ; 5,2 % des personnes de 61 ans ont perçu le RSA après 50 ans (er1328) ;
  // trimestres validés en plus : aucune série publique, hypothèse 749 de 4 à 16 ; un trimestre vaut 1/172 du Mico.
  rsa: {
    nouveauxRetraites: 781_000,
    partPasseeAuRSA: 0.052,
    trimestres: { bas: 4, central: 8, haut: 16 },
  },

  // Revalorisation légale des pensions de base (loi en vigueur) : 1,022 (revalo2025), 1,009 (revalo2026) ;
  // 2027 : règle de l'article L161-25, prix hors tabac moyens 2026 : +2,1 % (resf2027), +1,9 % (raa2026).
  revalorisation: { 2025: 1.022, 2026: 1.009, 2027: { bas: 1.019, central: 1.021, haut: 1.021 } },

  // Salaire moyen par tête (resf2027) ; 2027 ± 0,5 point (hypothèse 749).
  // Smic NFP : 1 600 € contre 1 477,93 × 1,016 € nets en loi actuelle (smicNet), élasticité 0,08 (smicExperts).
  salaires: {
    smpt2025: smpt[2025],
    smpt2026: smpt[2026],
    smpt2027: { bas: smpt[2027] - 0.005, central: smpt[2027], haut: smpt[2027] + 0.005 },
    smicLoi2027: 1477.93 * 1.016,
    elasticiteSmic: 0.08,
    // Salaire brut annuel moyen en 2027 : 3 602 € par mois en 2024 (inseeSalaires) porté avec le SMPT.
    smptNiveau2027: 3602 * 12 * croissanceSalaires,
  },

  // Pensions des régimes de base : 10,091 % du PIB en 2025, tous régimes moins complémentaires (cor2026Donnees, fig. 2.6),
  // part du PIB tenue constante (hypothèse 749) ; bas : masse 2025 sans croissance.
  indexation: {
    partPib: 0.10091,
    masseParAnnee: { 2025: 0.10091 * 2991.1, 2026: 0.10091 * 3051, 2027: 0.10091 * PIB2027 },
    masse2027: { bas: 0.10091 * 2991.1, central: 0.10091 * PIB2027, haut: 0.10091 * PIB2027 },
  },

  // Autres dépenses sociales (chômage, invalidité, maladie, minima) : 20 % des économies de la réforme de 2010 (rabateRochut2017).
  // Document de travail : hors fourchette, publié en sensibilité (principe 11).
  autresDepenses: { part: 0.2 },

  // Emploi perdu en 2027 par l'abrogation.
  // 2023 : +100 000 emplois de 55-64 ans en 2025, +300 000 en 2030 (etudeImpact2023, art. 7, impacts économiques) ;
  // 2027 interpolé. Prévision ex ante, aucune évaluation ex post de la réforme de 2023 : sensibilité, hors fourchette (principe 11). 2010 : probabilité d'emploi à 60 ans +17 points (hommes), +16 (femmes) (insee2017),
  // appliquée aux 60 et 61 ans : 859 589 et 865 613 personnes au 1er janvier 2026 (inseePop).
  emploi: {
    reforme2023: { bas: 100_000, central: 100_000 + (2 / 5) * 200_000, haut: 100_000 + (2 / 5) * 200_000 },
    reforme2010age62: { bas: 0.16 * (859_589 + 865_613), central: 0.165 * (859_589 + 865_613), haut: 0.17 * (859_589 + 865_613) },
  },
  // Prélèvements hors retraite sur un salaire, taux légaux 2026 (urssaf2026) : maladie 13 %, famille 5,25 %,
  // chômage 4 %, AGS 0,25 %, CSA 0,3 %, Fnal 0,1 %, CSG 9,2 % et CRDS 0,5 % sur 98,25 % du brut : 32,4 %.
  // La réduction générale dégressive baisse ce taux sous 3 Smic : bas 25 %, central 30 % (hypothèse 749).
  prelevementsHorsRetraite: { taux: { bas: 0.25, central: 0.3, haut: 0.13 + 0.0525 + 0.04 + 0.0025 + 0.003 + 0.001 + 0.9825 * (0.092 + 0.005) } },

  // Cotisation vieillesse patronale déplafonnée (CSS L241-3) : +0,25 point par an pendant 5 ans (programmeNFP2024) ;
  // payeur et tranche : « cotisation patronale déplafonnée » (amendementAS1628, amendement1046, amendement1545).
  // Hausses à partir de la LFSS 2025 : +0,75 point en 2027 ; bas : à partir de 2026.
  // Assiette : masse salariale du secteur privé 2025, somme des quatre trimestres bruts (urssafMasse) : 184 467, 186 688,
  // 178 232 et 190 643 M€ ; portée en 2027 par le SMPT, emploi constant. Haut : plus les salariés agricoles (msaBilan2025).
  // Employeurs publics exclus : leur cotisation est un transfert entre administrations publiques.
  cotisations: {
    points2027: { bas: 0.5, central: 0.75, haut: 0.75 },
    pointsPleins: 1.25,
    masse2025: 740.031,
    msa2025: { bas: 0, central: 0, haut: 28.1 },
    // Contrôle : un point déplafonné vaut 5,7 Md€ en 2014 sur le secteur privé, et +0,3 point a rapporté 1 387 M€ en 2014
    // (ccss2015, p. 38 et 51) ; masse Urssaf 2014 : 517,37 Md€ (urssafMasse).
    controle: { masse2014: 517.37, pointCcss2014: 5.7, hausse2014: { points: 0.3, md: 1.387 } },
    // a : part de la hausse brute encaissée après allègements généraux ; bas : 2014, 1 387 / (0,3 · 5 700) (ccss2015) ;
    // central et haut : 1, les textes du NFP laissent la réduction générale (CSS L241-13) telle quelle.
    partEncaissee: { bas: 1.387 / (0.3 * 5.7), central: 1, haut: 1 },
    // θ : part passée sur les salaires en 5 à 6 ans pour une cotisation patronale sans droit associé, 6 % et 21 %,
    // non différentes de zéro (bozio2025, p. 4) ; la cotisation déplafonnée n'ouvre pas de droit à pension.
    passageSalaires: { bas: 0.21, central: 0, haut: 0 },
    estimationsBozio: [0.06, 0.21],
    // Cotisations vieillesse plafonnées : assiette = masse × 6,3 / 7,3, rapport des points plafonné et déplafonné en 2025
    // (repss2025, hypothèse 749 : même rapport sur la masse Urssaf). θ lié : cotisation qui ouvre un droit, passage entier
    // sur les salaires, 1,06 ramené à 1 ; 0,91 sans tendances individuelles (bozio2019Lie).
    pointPlafonne2025: 6.3,
    pointDeplafonne2025: 7.3,
    passageSalairesLie: { bas: 1, central: 1, haut: 0.91 },
    // Chiffre du parti, cité sur la page, jamais une entrée (docs/PHILOSOPHY.md) : « rapportera précisément 13 milliards
    // d'euros par an une fois la montée en charge effectuée » (amendementAS1628).
    chiffreParti: { md: 13, source: "amendementAS1628" },
  },

  // Loi en vigueur pour les départs de 2027 (cnav2026, p. 3 et 6) : générations 1964 et 1er trimestre 1965, âge légal
  // 62 ans et 9 mois, 170 trimestres. Base de toutes les lignes des partis d'aujourd'hui ; les lignes de 2024 gardent la leur.
  loi2027: { ageLegal: 62.75, trimestres: 170 },
  // Contrôle sur la page (règle G7) : réforme de 2023 en 2027, régimes obligatoires de base seulement, rendement initial
  // 1,8 Md€ réduit de 1,0 par la suspension, 0,8 net (plfss2027, branche vieillesse). R23 porte sur tous les régimes.
  plfss2027Reforme2023: { initial: 1.8, suspension: 1.0, net: 0.8 },

  // Relèvement de l'âge légal au-delà de la loi : rendement d'un trimestre d'âge en plus, lu à rebours sur l'étude
  // d'impact (etudeImpact2023) : la loi de 2023 ajoute un trimestre par génération, et son rendement passe de 3,3 Md€
  // en 2024 à 5,3 en 2025 et 7,5 en 2026. Bas +2,0, haut +2,2, central la pente de 2024 à 2026.
  // Emploi (sensibilité, ex ante) : +40 000 par an de 2025 à 2030 (300 000 − 100 000 sur 5 ans), par trimestre d'âge.
  relevement: {
    parTrimestre: { bas: 5.3 - 3.3, central: (7.5 - 3.3) / 2, haut: 7.5 - 5.3 },
    emploiParTrimestre: (300_000 - 100_000) / 5,
  },

  // Partis d'aujourd'hui : paramètres lus dans leurs textes (data/partis.js, TEXTES et POSITIONS), rang 1 sauf mention.
  partis2027: {
    LFI: {
      texte: "avc2026-secu-ch1",
      // « puis abaisser l'âge de départ jusqu'à restaurer le droit à la retraite à 60 ans à taux plein pour 40 annuités »
      ageLegal: 60,
      trimestres: 160,
      // « au niveau du SMIC revalorisé » : le Smic du programme, 1 700 € nets (même texte, ligne Smic).
      micoNet: 1700,
      // « 1 337 euros pour une personne seule » ; couple : 24 060 € par an au 1er janvier 2027 (ppl3176, art. 3, II, rang 2).
      aspa: { seul: 1337, couple: 24_060 / 12, texteCouple: "ppl3176" },
    },
    PS: {
      texte: "psProjet2026",
      ageLegal: 62,
      // « une durée de cotisation fixée à 43 annuités » : 172 trimestres dès 2027, ou la trajectoire de la loi vers 172.
      trimestres: 172,
    },
    Ecologistes: {
      texte: "ecoProg2026",
      ageLegal: 62,
      // « Augmenter les cotisations vieillesses de 0,2 point/an pendant le quinquennat » : +0,2 en 2027.
      points2027: 0.2,
    },
    Horizons: {
      texte: "philippe-retraites",
      // « Porter progressivement l'âge de départ à 65 ans et la durée de cotisation à 45 ans, en moins de dix ans. »
      ageLegal: 65,
      trimestres: 180,
      ans: 10,
    },
    MoDem: {
      texte: "modem2027",
      // « Ne pas augmenter [...] les pensions de retraite [...] en 2027 » : coefficient 1.
      revalorisation2027: 1,
      // « Mettre fin à l'indexation automatique » : coefficient fixé chaque année par la LFSS, plancher 1, égal à 1 sans
      // décision (amendement n° 2769, PLFSS 2027, rang 2). En 2027, son effet est celui de l'année blanche : 0 de plus.
      texteFinIndexation: "modem2769",
    },
    RN: {
      // Contre-budget 2027 du groupe (rang 1) : « Mettre en œuvre la réforme des retraites de Marine Le Pen », sans âge ni
      // durée. Paramètres du texte le plus proche en date qui les fixe (règle G1 de rn-today-design-r1) : PPL n° 284,
      // 62 ans dès la génération 1955, 168 trimestres dès 1961. L'amendement 344 suspend la réforme de 2023 : position datée.
      texte: "cbRn2027",
      texteParametres: "ppl284",
      ageLegal: 62,
      trimestres: 168,
      texteSuspension: "rn344",
      // Chiffre du parti, cité sur la page, jamais une entrée (docs/PHILOSOPHY.md).
      chiffreParti: 1.9,
    },
    Renaissance: {
      texte: "attalMesure-zero-deficit-2037",
      // « année blanche en 2028 avec les petites retraites protégées » : aucun effet en 2027 (règle 5).
      anneeBlanche: 2028,
    },
  },

  // Chiffres Montaigne, en comparaison seulement (principe 9), Md€ par an à horizon 2027.
  montaigne: {
    RN: { total: 34.7, composantes: { "Réformes 2003 à 2014, avant 20 ans et partielle pour les autres": 26.5, "Réforme de 2023": 8.2 }, bas: 31.5, haut: 44.7 },
    NFP: { total: 58, composantes: { "Réforme de 2023": 8.2, "Âge de 2010": 27, "Minimum vieillesse": 0.7, "Minimum contributif": 13.9, "Années de RSA": 8.4 }, bas: 49, haut: 67 },
    indexation: { total: 13.4, parAnnee: { 2025: 6.6, 2026: 3.4, 2027: 3.4 } },
    // La synthèse NFP met 6,3 Md€ sur la hausse de 0,25 point et 6,3 sur les cotisations sur dividendes et participation ;
    // la fiche p. 15 ne raisonne que sur l'assiette (heures supplémentaires 1,7 et exemptions 4,57 Md€) (montaigneCotisations).
    cotisations: { total: 6.3, heuresSup: 1.7, exemptions: 4.57, recettesSynthese: 54, sommeLignes: 54.5 },
    // Partis d'aujourd'hui : aucune ligne chiffrée par Montaigne à la date de lecture (montaigneReperes2027).
    partis2027: { chiffre: null, lu: "2026-11-29", source: "montaigneReperes2027" },
  },
};
