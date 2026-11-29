// Données du modèle des services publics du NFP (models/servicespublics.js). M€ courants sauf mention.
// Chaque valeur porte sa source dans SOURCES_SERVICES_PUBLICS. Un triplet { bas, central, haut } marque une valeur
// incertaine ; bas et haut désignent le coût le plus faible et le plus fort.

export const SOURCES_SERVICES_PUBLICS = {
  programmeNFP2024: {
    titre: "Nouveau Front populaire, Contrat de législature, juin 2024, p. 5, 10, 15, 22 et 23 (copie de La France insoumise)",
    url: "https://lafranceinsoumise.fr/wp-content/uploads/2024/06/PROGRAMME-FRONT-POPULAIRE.pdf",
  },
  amendementIICF451: {
    titre: "Assemblée nationale, PLF 2025, amendement n° II-CF451, M. Vannier et le groupe La France insoumise - Nouveau Front populaire, 23 octobre 2024, adopté en commission : gratuité de l'école publique",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/0324C/CION_FIN/CF451.pdf",
  },
  ppl240: {
    titre: "Assemblée nationale, proposition de loi n° 240 visant à garantir la gratuité de l'éducation, M. Vannier et autres, 20 septembre 2022",
    url: "https://www.assemblee-nationale.fr/dyn/16/textes/l16b0240_proposition-loi.pdf",
  },
  amendementII2526: {
    titre: "Assemblée nationale, PLF 2025, amendement n° II-2526, M. Lahmar et le groupe La France insoumise - Nouveau Front populaire, 7 novembre 2024 : garantie d'autonomie",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/0324C/AN/2526.pdf",
  },
  amendementIICF987: {
    titre: "Assemblée nationale, PLF 2025, amendement n° II-CF987, 24 octobre 2024, « amendement d'appel » (garantie d'autonomie), non retenu",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/0324C/CION_FIN/CF987.pdf",
  },
  amendementII4126: {
    titre: "Assemblée nationale, PLF 2024, amendement n° II-4126, 4 novembre 2023, « amendement d'appel » (500 000 places de garde sur cinq ans), non retenu",
    url: "https://www.assemblee-nationale.fr/dyn/16/amendements/1680C/AN/4126.pdf",
  },
  amendementII1587: {
    titre: "Assemblée nationale, PLF 2026, amendement n° II-1587, 13 novembre 2025, « amendement d'appel » (500 000 places de garde sur cinq ans), non retenu",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/1906C/AN/1587.pdf",
  },
  deppRers2026ch10: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 10, fiche 10.02, p. 411 : financement des activités d'éducation en 2024, financeur final",
    url: "https://www.education.gouv.fr/sites/default/files/document/10-budget-couts-et-financementpdf-519303.pdf",
  },
  deppRers2026ch3: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 3, fiche 3.01 : élèves du premier degré, rentrée 2025",
    url: "https://www.education.gouv.fr/sites/default/files/document/3-les-eleves-du-premier-degrepdf-519282.pdf",
  },
  deppRers2026ch4: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 4, fiches 4.01 et 4.06 : élèves du second degré, rentrée 2025",
    url: "https://www.education.gouv.fr/sites/default/files/document/4-les-eleves-du-second-degrepdf-521305.pdf",
  },
  hcfea2024: {
    titre: "Haut Conseil de la famille, de l'enfance et de l'âge, Conseil de la famille, rapport sur la restauration scolaire, novembre 2024, p. 59, 98 et 99 (compte de l'éducation 2014 par degré, DEPP, dossier n° 206 ; fréquentation)",
    url: "https://vie-publique.fr/files/rapport/pdf/296369.pdf",
  },
  depp2019internes: {
    titre: "DEPP, « 201 500 élèves du second degré sont internes à la rentrée 2018 », 3,6 % des élèves du second degré",
    url: "https://www.education.gouv.fr/depp/201-500-eleves-du-second-degre-sont-internes-la-rentree-2018-5531",
  },
  holfordRabe2022: {
    titre: "Holford, Rabe, Going universal: the impact of free school lunches on child body weight outcomes, Journal of Public Economics Plus 3 (2022), section 5.2, figures 8 et 9",
    url: "https://doi.org/10.1016/j.pubecp.2022.100016",
  },
  montaigneGratuite: {
    titre: "Institut Montaigne, Législatives 2024, NFP : proposer la gratuité intégrale à l'école",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/proposer-la-gratuite-integrale-a-lecole-cantine-scolaire-fournitures-transports-activites-periscolaires",
  },
  inseePauvrete2024: {
    titre: "Insee, Insee Première n° 2117, Niveau de vie et pauvreté en 2024, juillet 2026 : seuil à 60 % 1 337 € par mois, 9 817 milliers de personnes pauvres, intensité 19,7 %",
    url: "https://www.insee.fr/fr/statistiques/fichier/9019316/ip2117.pdf",
  },
  inseeTypeMenage2024: {
    titre: "Insee, Pauvreté selon le type de ménage et le seuil, données annuelles de 1996 à 2024, figure 2, et seuil de pauvreté selon la composition familiale, 2024",
    url: "https://www.insee.fr/fr/statistiques/3566846",
  },
  inseeAge2024: {
    titre: "Insee, Taux de pauvreté selon l'âge, 2024 : 22,4 % des moins de 18 ans",
    url: "https://www.insee.fr/fr/statistiques/3565548",
  },
  drees106: {
    titre: "Drees, Les Dossiers de la Drees n° 106, enquête nationale sur les ressources des jeunes 2014 : 769 000 jeunes de 18 à 24 ans pauvres hors du domicile parental, taux de pauvreté 34,2 %",
    url: "https://onpe.france-enfance-protegee.fr/wp-content/uploads/2025/04/dd106.pdf",
  },
  dreesER1370: {
    titre: "Drees, Études et Résultats n° 1370, mai 2026, Non-recours au RSA fin 2021 : 33 à 37 % des foyers éligibles, 29 à 32 % de la masse des droits",
    url: "https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/260506-non-recours-au-rsa-fin-2021",
  },
  bargainDoorley2011: {
    titre: "Bargain, Doorley, Caught in the trap? Welfare's disincentive and the labor supply of single men, Journal of Public Economics 95 (2011), p. 1096-1110 : participation des hommes seuls peu diplômés 7 à 10 % plus basse à 25 ans (RMI)",
    url: "https://ideas.repec.org/a/eee/pubeco/v95y2011i9-10p1096-1110.html",
  },
  onape2025: {
    titre: "Cnaf, Onape, L'accueil du jeune enfant en 2024, édition 2025, fiche 15 : coût de revient d'une place en crèche PSU, 19 450 € en 2024",
    url: "https://caf.fr/sites/default/files/medias/061/PARTENAIRES/NOS-PUBLICATIONS/CNAF_ONAPE_EDITION_2025.pdf",
  },
  courComptesAJE2024: {
    titre: "Cour des comptes, La politique d'accueil du jeune enfant, rapport public thématique, décembre 2024 : financement des crèches PSU en 2022, coût public annuel d'une place d'accueil formel, coût d'investissement",
    url: "https://www.vie-publique.fr/files/rapport/pdf/296579.pdf",
  },
  insee3301: {
    titre: "Insee, Comptes de la Nation 2024, tableau 3.301, dépenses des administrations publiques par fonction (COFOG)",
    url: "https://www.insee.fr/fr/statistiques/8574707",
  },
  eurostatPib2014: {
    titre: "Eurostat, nama_10_gdp, PIB de la France aux prix courants, 2014 : 2 153 733,1 M€, mise à jour du 27 novembre 2026",
    url: "https://ec.europa.eu/eurostat/databrowser/view/nama_10_gdp/default/table",
  },
  papCulture2027: {
    titre: "PLF 2027, mission Culture, projet annuel de performances, p. 16 : 3 649,2 M€ de CP contre 3 744,5 M€ en LFI 2026",
    url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1128219/file/x.pdf",
  },
  depsChiffresCles2025: {
    titre: "Ministère de la Culture, DEPS, Chiffres clés 2025, financement de la culture",
    url: "https://www.culture.gouv.fr/zh/mc/content/download/391039/file/Chiffres%20cl%C3%A9s%202025_DEPS_Financement%20de%20la%20culture_Fiche.pdf?version=2",
  },
  senatSJVA2027: {
    titre: "Sénat, commission des finances, note de présentation Sport, jeunesse et vie associative, PLF 2027, p. 6 : programme 219 Sport, mission entière",
    url: "https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_PLF_2027_SJVA.pdf",
  },
  senatRapportGeneral2027: {
    titre: "Sénat, rapport général sur le PLF 2027, tome I, p. 141 : dépenses nettes du budget général, 474,9 Md€",
    url: "https://www.senat.fr/rap/l26-156-1/l26-156-11.pdf",
  },
  plf2027art42: {
    titre: "Assemblée nationale, projet de loi de finances pour 2027, n° 3210, article 42 : plafonds des taxes affectées à l'Agence nationale du sport et rendement prévu",
    url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3210_projet-loi.pdf",
  },
  montaigneNFPmicro: {
    titre: "Institut Montaigne, Synthèses des micro-chiffrages, Nouveau Front populaire, juillet 2024, p. 1 et 2",
    url: "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
  },
  montaigneNFP: {
    titre: "Institut Montaigne, Législatives 2024, synthèse Nouveau Front populaire",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/synthese",
  },
};

export const DONNEES = {
  // PIB nominal, Md€ (eurostatPib2014 ; 2024 : data/immigration.js, eurostatPib ; 2027 : data/retraites.js, resf2027).
  pib2014: 2153.7331,

  // Programme (p. 5) : « Faire les premiers pas pour la gratuité intégrale à l'école : cantine scolaire, fournitures,
  // transports, activités périscolaires ». Périmètre (amendementIICF451) : cantines, transport scolaire, sorties
  // scolaires, activités périscolaires, manuels, fournitures, « pour l'ensemble des élèves, de l'école primaire au
  // lycée » ; bas : le public seul (ppl240, articles L132-1 et L132-2, et l'intitulé « Gratuité de l'école publique »).
  ecole: {
    // Restauration et hébergement scolaires payés par les ménages, 2014, 1er et 2d degré, supérieur exclu (hcfea2024,
    // p. 98, d'après le compte de l'éducation). Dépense totale de la fonction par degré, pour l'effet de fréquentation.
    restaurationMenages2014: { premier: 1920, second: 2450 },
    restaurationTotale2014: { premier: 5076, second: 4219 },
    // Internat : 3,6 % des élèves du second degré (depp2019internes). Une pension pèse k demi-pensions
    // (hypothèse 749). L'internat n'est pas la « cantine scolaire » : retiré au bas et au central, gardé au haut.
    partInternes: 0.036,
    pensionEnDemiPensions: 4,
    // Ménages, 2024, financeur final (deppRers2026ch10, fiche 10.02). Fournitures : ligne prise entière.
    transports2024: 653,
    fournitures2024: 3172,
    // Élèves, rentrée 2025, milliers (deppRers2026ch3, deppRers2026ch4).
    eleves: { premier: { public: 5315.6, total: 6154.9 }, second: { public: 4431.3, total: 5621.0 }, college: 3359.928, lycee: 2261.1 },
    // Fréquentation de la cantine (hcfea2024) : 1er degré 80 % (Cnaf 2019), collège 73,2 %, lycée 65,7 % (2023).
    frequentation: { premier: 0.8, college: 0.732, lycee: 0.657 },
    // Recours après la gratuité universelle (holfordRabe2022, section 5.2) : environ 85 % des élèves qui n'y avaient pas
    // droit. Haut de fourchette seulement (PRINCIPLES 11).
    frequentationGratuite: 0.85,
    // Périscolaire : aucune série officielle des paiements des familles ; composante Montaigne, Md€ (montaigneGratuite) :
    // 2,6 public et privé, 2,2 public du premier degré.
    periscolaireMontaigne: { tous: 2.6, public: 2.2 },
    // Rythme : « premiers pas » ; mesure sans date, entière au central, moitié au bas.
    rythme: { bas: 0.5, central: 1, haut: 1 },
  },

  // Programme (p. 10) : « une garantie d'autonomie qui complète les revenus des ménages situés sous le seuil de
  // pauvreté (accessible dès 18 ans pour les personnes indépendantes fiscalement et dès 16 ans pour les élèves de
  // l'enseignement professionnel) ». Bas et central (amendementII2526) : jeunes détachés du foyer fiscal parental
  // jusqu'à 25 ans, élèves de la voie professionnelle dès 16 ans. Haut : tous les ménages pauvres (programme).
  autonomie: {
    // Jeunes de 18 à 24 ans pauvres hors du domicile parental, 2014 (drees106) ; effectif gardé en 2027.
    jeunesPauvres: 769_000,
    // Élèves de la voie professionnelle au lycée, rentrée 2025 (deppRers2026ch4, fiche 4.06), dans les ménages
    // au taux de pauvreté des moins de 18 ans (inseeAge2024), pour 0,5 UC chacun (14 ans ou plus).
    elevesPro: 661_631,
    pauvreteMineurs: 0.224,
    ucElevePro: 0.5,
    // Écart relatif médian au seuil, 2024 (inseePauvrete2024), pris pour l'écart moyen, que l'Insee ne publie pas.
    intensite: 0.197,
    // Personnes pauvres par type de ménage, 2024, milliers (inseeTypeMenage2024), et UC par personne
    // (seuils par composition de l'Insee ; composition type : hypothèse 749).
    pauvresParType: [
      { type: "personnes seules de moins de 65 ans", n: 1327, ucParPersonne: 1 },
      { type: "familles monoparentales", n: 1984, ucParPersonne: 1.3 / 2 },
      { type: "couples sans enfant", n: 539, ucParPersonne: 1.5 / 2 },
      { type: "couples avec enfants", n: 3806, ucParPersonne: 2.1 / 4 },
      { type: "autres ménages de moins de 65 ans", n: 633, ucParPersonne: 1.8 / 3 },
      { type: "personnes seules ou familles monoparentales de 65 ans ou plus", n: 873, ucParPersonne: 1 },
      { type: "couples de 65 ans ou plus", n: 588, ucParPersonne: 1.5 / 2 },
      { type: "autres ménages de 65 ans ou plus", n: 67, ucParPersonne: 1.8 / 3 },
    ],
    // Recours : 1 − non-recours au RSA en masse des droits, 29 à 32 % (dreesER1370) ; mesure d'une autre
    // prestation, prise pour la garantie : hypothèse 749.
    recours: { bas: 0.68, central: 0.7, haut: 1 },
    // Réponse de l'activité (bargainDoorley2011) : sensibilité seulement, l'enquête de 2014 ne publiant pas les
    // revenus d'activité des jeunes éligibles.
    baisseActivite: { bas: 0.07, haut: 0.1 },
    rythme: { bas: 0.5, central: 1, haut: 1 },
  },

  // Programme (p. 15) : « un service public de la petite enfance ouvrant 500 000 places en crèches ou autre solution
  // de garde ». Les amendements qui donnent un rythme de cinq ans sont « d'appel » (amendementII4126, amendementII1587).
  creches: {
    places: 500_000,
    // Coût de revient d'une place PSU, 2024 (onape2025) ; part des familles 17 % en 2022 (courComptesAJE2024).
    coutRevientPSU2024: 19450,
    partFamilles: 0.17,
    financementPSU2022: { familles: 0.17, caf: 0.458, tiers: 0.372 },
    // Coût public annuel d'une place d'accueil formel, hors préscolarisation et investissement (courComptesAJE2024).
    coutPublicAccueilFormel: 13000,
    // Investissement par place créée (courComptesAJE2024) : montré à côté, non compté, le coût de revient des
    // crèches privées, qui ouvrent 95 % des places, comptant déjà loyers et amortissements (onape2025).
    investissementParPlace: { marchand: 30000, public: 50000 },
    // Dépense publique d'accueil du jeune enfant, 2024, M€ (onape2025).
    depensePublique2024: { total: 17527, brancheFamille: 12028, collectivites: 2909, etat: 2591 },
    rythme: { bas: 0.5, central: 1, haut: 1 },
  },

  // Programme (p. 22) : « Renforcer le budget public consacré à l'art, la culture et la création pour le porter à 1%
  // du PIB par an ». Base : toutes administrations publiques, COFOG 2024 (data/themes.js, insee3301).
  culture: {
    cible: 0.01,
    // Mission Culture, CP (papCulture2027), M€ : la tendance à la baisse fonde le haut (base gelée en euros courants).
    missionCulture: { lfi2026: 3744.5, plf2027: 3649.2 },
    // Recoupement, Md€ 2024 (depsChiffresCles2025) : ministère 4,6, autres ministères 5,0, collectivités 9,985.
    deps2024: { ministere: 4.6, autresMinisteres: 5.0, collectivites: 9.985 },
    rythme: { bas: 0.5, central: 1, haut: 1 },
  },

  // Programme (p. 23) : « Porter les moyens du ministère des sports à 1% du budget de l'État et déplafonner les taxes
  // affectées au sport amateur ».
  sport: {
    cible: 0.01,
    // Dépenses nettes du budget général 2027, M€ (senatRapportGeneral2027).
    budgetEtat2027: 474_900,
    // CP 2027, M€ (senatSJVA2027) : programme 219 Sport, mission Sport, jeunesse et vie associative.
    programme219: 500.8,
    mission: 1251,
    // Taxes affectées à l'ANS, 2027, M€ (plf2027art42) : plafonds ; rendement des paris sportifs 208,364 M€.
    plafonds: { taxeBuffet: 59.7, parisSportifs: 180.444 },
    rendementParisSportifs2027: 208.363994,
    // Taxe Buffet : 41,1 M€ en 2025, sous son plafond (senatSJVA2027).
    rendementTaxeBuffet2025: 41.1,
    rythme: { bas: 0.5, central: 1, haut: 1 },
  },

  // Chiffres Montaigne, Md€ par an (montaigneNFP, montaigneNFPmicro).
  montaigne: {
    ecole: 13,
    ecoleComposantes: { scolarisation: 8.7, fournitures: 3, periscolaire: 2.6, publicSeul: 11.8, tous: 14.3 },
    autonomie: 12.3,
    autonomieMontant2022: 1063,
    creches: 5.7,
    cultureSport: 20.2,
    cofog2022: { sport: 14.662, culture: 18.343, unPointPib: 25.4 },
  },
};
