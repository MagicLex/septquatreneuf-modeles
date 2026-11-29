// Données du modèle fraude fiscale (models/fraudefiscale.js). Montants en milliards d'euros (Md€) sauf mention.
// Méthode commune aux deux articles sur la fraude (fiscale et sociale) : chaque chiffre porte une seule classe,
// et deux classes ne s'additionnent jamais.
//   detectee : montants trouvés par le contrôle (erreurs comprises quand la source ne les sépare pas) ;
//   evaluee  : manque à gagner estimé par un modèle ou des contrôles aléatoires ;
//   stock    : patrimoine détenu à l'étranger, déclaré ou non : ce n'est pas une fraude ;
//   evitement : optimisation légale, nommée, jamais comptée ni dessinée comme une fraude.
// Les tableaux DNVSF et STDR viennent des données de la Cour des comptes publiées sous licence ODbL 1.0.

export const SOURCES_FRAUDE = {
  cour2025: {
    titre: "Cour des comptes, La lutte contre la fraude fiscale, rapport public thématique, 16 décembre 2025 : tableau 1, p. 25 ; tableau 2, p. 26 ; absence d'estimation, p. 28",
    url: "https://www.ccomptes.fr/sites/default/files/2025-12/20251216-Lutte-contre-la-fraude-fiscale.pdf",
  },
  an3072: {
    titre: "Assemblée nationale, commission des finances, rapport d'information n° 3072 sur les moyens du contrôle fiscal, 21 juillet 2026 : résultats et encaissements du contrôle fiscal 2015 à 2025, d'après les cahiers statistiques de la DGFiP, p. 14",
    url: "https://www.assemblee-nationale.fr/dyn/docs/RINFANR5L17B3072.pdf",
  },
  bilan2025: {
    titre: "Ministère de l'Économie, Lutte contre la fraude : un contrôle fiscal toujours plus efficace en 2025, bilan du contrôle fiscal 2025, 7 avril 2026",
    url: "https://www.economie.gouv.fr/actualites/lutte-contre-la-fraude-un-controle-fiscal-toujours-plus-efficace-en-2025",
  },
  ceVatGap2025: {
    titre: "Commission européenne, DG TAXUD, VAT gap in Europe, report 2025, tableaux : tableau 7 (France, 2022 et 2023), séries 2013 à 2024 (2024 en prévision)",
    url: "https://taxation-customs.ec.europa.eu/document/download/b3045343-a25a-4fcf-97c8-b27c413b95ad_en?filename=VAT-GAP-2025-tables.xlsx",
  },
  cpo2024: {
    titre: "Conseil des prélèvements obligatoires, Conforter l'égalité des citoyens devant l'imposition des revenus, octobre 2024, p. 138",
    url: "https://www.vie-publique.fr/files/rapport/pdf/295784.pdf",
  },
  dgfip7: {
    titre: "DGFiP Analyses n° 7, Le manque à gagner de TVA en France, septembre 2024 : graphique 7 et fichier de données",
    url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_analyses/2024/num07_09/dgfip_analyses_07_2024.xlsx",
  },
  dgfip11: {
    titre: "DGFiP Analyses n° 11, Manque à gagner en matière d'impôt sur les sociétés : une première estimation à 6 Md€, octobre 2026 : p. 1 et graphique 1",
    url: "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_analyses/2026/num11_10/dgifp_analyses_11_2026.xlsx",
  },
  cour2017: {
    titre: "Cour des comptes, Les régularisations d'avoirs à l'étranger gérées par le STDR, communication à la commission des finances de l'Assemblée nationale, octobre 2017",
    url: "https://www.vie-publique.fr/files/rapport/pdf/194000223.pdf",
  },
  cour2017donnees: {
    titre: "Cour des comptes, Les régularisations d'avoirs à l'étranger, données (tableaux 8 et 12, annexe 5), data.gouv.fr, licence ODbL 1.0, 2018",
    url: "https://www.data.gouv.fr/datasets/les-regularisations-davoirs-a-letranger",
  },
  ajz2019: {
    titre: "Alstadsæter, Johannesen et Zucman, Tax Evasion and Inequality, American Economic Review 109(6), 2019, p. 2073 à 2075",
    url: "https://doi.org/10.1257/aer.20172043",
  },
  ajz2018: {
    titre: "Alstadsæter, Johannesen et Zucman, Who owns the wealth in tax havens? Macro evidence and implications for global inequality, Journal of Public Economics 162, 2018",
    url: "https://doi.org/10.1016/j.jpubeco.2018.01.008",
  },
  atlas: {
    titre: "Faye, Godar, Moura et Zucman, Global Offshore Wealth, 2001-2023, EU Tax Observatory, Atlas of the Offshore World, données et code publics",
    url: "https://github.com/eutaxobservatory/global-offshore-wealth-2001-2023",
  },
  banqueMondiale: {
    titre: "Banque mondiale, PIB de la France en dollars courants (NY.GDP.MKTP.CD)",
    url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=FR",
  },
  gter2024: {
    titre: "EU Tax Observatory, Global Tax Evasion Report 2024, constat n° 5, p. 9, d'après Bach, Bozio, Guillouzouic et Malgouyres",
    url: "https://taxobservatory.eu/www-site/uploads/2026/04/global_tax_evasion_report_24.pdf",
  },
};

// Le groupe que vise l'article : le 0,01 % des ménages au plus haut patrimoine, celui des estimations publiées.
export const SEUIL = { pct: 0.01, libelle: "les 0,01 % de ménages au plus haut patrimoine", court: "top 0,01 %", source: "ajz2019" };

// Résultats du contrôle fiscal, tous contribuables, Md€. 2015 à 2024 : tableau 1 de la Cour (deux décimales) ;
// 2025 : rapport n° 3072 (une décimale). Changement de méthode en 2019 : montants mis en recouvrement après
// les commissions, et non plus notifiés ; il reporte plus de 2 Md€ sur 2020 (Cour, citée par le rapport n° 3072).
export const CONTROLE = {
  population: "tous contribuables",
  sources: ["cour2025", "an3072"],
  rupture: 2019,
  reportRupture: 2,
  droitsNets: { 2015: 14.49, 2016: 13.55, 2017: 12.23, 2018: 11.27, 2019: 9.68, 2020: 6.90, 2021: 11.06, 2022: 11.95, 2023: 12.63, 2024: 14.04, 2025: 14.3 },
  creditsNonRembourses: { 2015: 1.63, 2016: 1.75, 2017: 1.76, 2018: 1.64, 2019: 1.78, 2020: 1.97, 2021: 2.22, 2022: 3.03, 2023: 3.30, 2024: 3.38 },
  penalites: { 2015: 5.07, 2016: 4.17, 2017: 3.92, 2018: 3.23, 2019: 2.41, 2020: 1.34, 2021: 2.38, 2022: 2.66, 2023: 2.56, 2024: 2.64, 2025: 2.8 },
  // Publiés par la Cour : servent au contrôle des sommes, jamais d'entrée.
  publies: {
    droitsRectifies: { 2015: 16.12, 2016: 15.29, 2017: 13.98, 2018: 12.92, 2019: 11.46, 2020: 8.88, 2021: 13.28, 2022: 14.98, 2023: 15.93, 2024: 17.42 },
    resultats: { 2015: 21.19, 2016: 19.47, 2017: 17.90, 2018: 16.15, 2019: 13.87, 2020: 10.22, 2021: 15.66, 2022: 17.64, 2023: 18.49, 2024: 20.05 },
  },
  stdr: { 2015: 2.65, 2016: 2.48, 2017: 1.31, 2018: 0.94, 2019: 0.36 },
  // Bilan 2025 du ministère : chiffres publiés, servent au contrôle des sommes.
  bilan2025: { notifie: 17.1, encaisse: 11.4, source: "bilan2025" },
  encaisse: { 2015: 12.2, 2016: 11.1, 2017: 9.4, 2018: 8.7, 2019: 11.3, 2020: 7.8, 2021: 10.7, 2022: 10.6, 2023: 10.6, 2024: 11.4, 2025: 11.4 },
};

// Droits nets rappelés par impôt, tous contribuables, Md€ (Cour 2025, tableau 2). La Cour précise que 2015 à 2017
// et 2020 dépassent le total du tableau 1, et que la répartition reflète l'intensité du contrôle, non la fraude.
export const PAR_IMPOT = {
  source: "cour2025",
  impots: [
    { cle: "is", nom: "Impôt sur les sociétés", parAn: { 2015: 4.84, 2016: 4.03, 2017: 3.93, 2018: 3.65, 2019: 3.02, 2020: 2.00, 2021: 3.08, 2022: 3.42, 2023: 3.19, 2024: 4.14 } },
    { cle: "enregistrement", nom: "Droits d'enregistrement, successions comprises", parAn: { 2015: 1.73, 2016: 1.64, 2017: 1.35, 2018: 0.95, 2019: 1.24, 2020: 1.43, 2021: 2.37, 2022: 2.69, 2023: 2.98, 2024: 3.57 } },
    { cle: "tva", nom: "TVA", parAn: { 2015: 2.24, 2016: 2.27, 2017: 2.13, 2018: 2.00, 2019: 1.76, 2020: 0.91, 2021: 1.59, 2022: 2.11, 2023: 2.07, 2024: 2.41 } },
    { cle: "ir", nom: "Impôt sur le revenu", parAn: { 2015: 2.79, 2016: 2.82, 2017: 2.45, 2018: 2.17, 2019: 1.69, 2020: 1.09, 2021: 1.77, 2022: 1.62, 2023: 2.24, 2024: 1.95 } },
    { cle: "fortune", nom: "Impôt sur la fortune (ISF, puis IFI depuis 2018)", parAn: { 2015: 1.02, 2016: 0.64, 2017: 0.63, 2018: 0.41, 2019: 0.40, 2020: 0.35, 2021: 0.38, 2022: 0.35, 2023: 0.30, 2024: 0.31 } },
    { cle: "locaux", nom: "Impôts locaux", parAn: { 2015: 0.51, 2016: 0.68, 2017: 0.59, 2018: 0.53, 2019: 0.50, 2020: 0.35, 2021: 0.57, 2022: 0.51, 2023: 0.47, 2024: 0.49 } },
    { cle: "autres", nom: "Autres impôts", parAn: { 2015: 1.50, 2016: 1.61, 2017: 1.29, 2018: 1.07, 2019: 0.92, 2020: 1.00, 2021: 1.30, 2022: 1.24, 2023: 1.37, 2024: 1.19 } },
  ],
  totalPublie: { 2015: 14.61, 2016: 13.68, 2017: 12.38, 2018: 10.78, 2019: 9.53, 2020: 7.13, 2021: 11.06, 2022: 11.95, 2023: 12.63, 2024: 14.04 },
};

// Manques à gagner officiels, Md€ par an, classe evaluee, erreurs non intentionnelles comprises, minorants.
// TVA : entreprises déclarant de la TVA ; graphique 7 : estimation et borne basse de l'intervalle à 95 %,
// « erreur » = largeur de l'intervalle (haut = bas + erreur). Années d'affaires ; 2020 provisoire.
export const TVA = {
  source: "dgfip7",
  population: "entreprises redevables de la TVA",
  fourchette: { bas: 6, haut: 10, de: 2010, a: 2020 },
  parAn: {
    2010: { centre: 6.4300704587041, bas: 5.99219792615006, erreur: 0.875745065108079 },
    2011: { centre: 8.45789464363224, bas: 7.97108128979725, erreur: 0.973626707669974 },
    2012: { centre: 9.86443487649509, bas: 9.09655495110108, erreur: 1.53575985078802 },
    2013: { centre: 9.73416632396777, bas: 8.82213779431158, erreur: 1.82405705931239 },
    2014: { centre: 8.24328075529467, bas: 7.63658450490283, erreur: 1.21339250078368 },
    2015: { centre: 6.84817771992688, bas: 6.33302359891137, erreur: 1.03030824203103 },
    2016: { centre: 6.7177653153162, bas: 6.17211268075144, erreur: 1.09130526912953 },
    2017: { centre: 8.27604812387692, bas: 7.35967436649367, erreur: 1.83274751476649 },
    2018: { centre: 7.99608357490554, bas: 7.24353075374865, erreur: 1.50510564231378 },
    2019: { centre: 8.02148203276359, bas: 6.90147980274233, erreur: 2.23590667649614 },
    2020: { centre: 7.65211950513084, bas: 5.82375411432254, erreur: 3.65673078161661, provisoire: true },
  },
  centre2019Publie: 8.02,
};
// Écart de conformité de TVA de la Commission, France, M€ : méthode descendante (TVA théorique d'après les comptes
// nationaux moins TVA encaissée). Il compte fraude, évitement, faillites et erreurs : estimé, jamais additionné à la DGFiP.
// 2024 est une prévision : la dernière estimation complète est 2023.
export const TVA_COMMISSION = {
  source: "ceVatGap2025",
  population: "toute l'économie",
  parAn: {
    2022: { theorique: 209942, encaisse: 199272, ecartPublie: 10670, pctPublie: 5.1 },
    2023: { theorique: 218170, encaisse: 206049, ecartPublie: 12121, pctPublie: 5.6 },
  },
};

// IS : sociétés déclarant l'IS et la TVA ; fourchette publiée pour 2015 à 2019, 10 à 16 % de l'IS net ;
// graphique 1 : estimation par année d'affaires (2021 provisoire).
export const IS = {
  source: "dgfip11",
  population: "sociétés soumises à l'IS",
  fourchette: { bas: 5.5, haut: 6.3, de: 2015, a: 2019, pctBas: 10, pctHaut: 16 },
  parAn: { 2015: 5.507897192, 2016: 6.279713826, 2017: 5.620914971, 2018: 5.516348251, 2019: 5.629457419, 2020: 4.744143024, 2021: 5.444755708 },
  provisoire: [2021],
};

// Impôts du haut de la distribution sans estimation officielle : ni la DGFiP ni la Cour ni le CPO n'en publient.
export const NON_PUBLIES = {
  impots: ["Impôt sur le revenu", "Impôt sur la fortune immobilière", "Droits de succession et de donation"],
  courts: ["Impôt sur le revenu", "IFI", "Successions et donations"],
  sources: ["cpo2024", "cour2025"],
  // Dernier chiffrage d'ensemble de l'écart fiscal, tous impôts, méthode dite expérimentale (Cour 2025, tableau 3, p. 29).
  ancien: { bas: 20.5, haut: 25.6, annee: 2007, source: "cour2025" },
  citationCpo: "La France ne produit pas d'évaluation de la fraude ou de l'écart fiscal en matière d'impositions des revenus.",
  citationCour: "Nul ne peut aujourd'hui se hasarder à affirmer que ce montant est proche de 30 ou de 130 Md€",
};

// DNVSF, qui contrôle les particuliers aux plus gros patrimoines et revenus : résultats financiers
// (droits nets et pénalités), euros, 2012 à 2016 (Cour 2017, annexe 5 ; aucun chiffre publié depuis).
export const DNVSF = {
  source: "cour2017donnees",
  population: "particuliers contrôlés par la DNVSF",
  droitsNets: { 2012: 383488630, 2013: 365774812, 2014: 467973241, 2015: 736107997, 2016: 786748792 },
  penalites: { 2012: 196344032, 2013: 150942086, 2014: 255611600, 2015: 247902453, 2016: 217724931 },
  resultatsPublies: { 2012: 579832662, 2013: 516716898, 2014: 723584841, 2015: 984010450, 2016: 1004473723 },
  // Contrôles sur place de 2016 : nombre de dossiers et part avec une pénalité pour activité frauduleuse.
  cfe2016: { dossiers: 390, tauxAfr: 0.2 },
};

// STDR : déclarations rectificatives volontaires d'avoirs non déclarés à l'étranger, 2013 à 2017.
// Tableau 8 : dossiers traités au 26 avril 2017, par montant d'avoirs (euros) ; tableau 12 : recettes, M€.
export const STDR = {
  source: "cour2017donnees",
  population: "contribuables régularisant des avoirs à l'étranger",
  au: "26 avril 2017",
  seuilsM: [1, 5],
  tranches: [
    { nom: "Avoirs nuls (défunts)", dossiers: 1522, avoirs: 0 },
    { nom: "Moins de 0,6 M€", dossiers: 16708, avoirs: 3929709827 },
    { nom: "De 0,6 à 1 M€", dossiers: 3333, avoirs: 2584190185 },
    { nom: "De 1 à 5 M€", dossiers: 5330, avoirs: 10582326185, auDessusDuMillion: true },
    { nom: "Plus de 5 M€", dossiers: 711, avoirs: 8550131682, auDessusDuMillion: true },
  ],
  totalPublie: { dossiers: 27634, avoirs: 25646357579, pctAvoirsPlus5M: 33.34, pctDossiersPlus5M: 2.57 },
  recettes: [
    { nom: "Impôt de solidarité sur la fortune", parAn: { 2014: 900, 2015: 848, 2016: 535 } },
    { nom: "Impôt sur le revenu", parAn: { 2014: 296, 2015: 671, 2016: 831 } },
    { nom: "Successions et donations", parAn: { 2014: 473, 2015: 536, 2016: 391 } },
    { nom: "Prélèvements sociaux", parAn: { 2014: 127, 2015: 301, 2016: 388 } },
    { nom: "Amendes", parAn: { 2014: 118, 2015: 298, 2016: 331 } },
    { nom: "Divers", parAn: { 2014: 0, 2015: 0.2, 2016: 0.2 } },
  ],
  recettesPubliees: { 2014: 1914, 2015: 2654, 2016: 2476, total: 7044 },
  // Synthèse de la Cour : environ 51 000 déclarations, 32 Md€ d'avoirs, 8 Md€ encaissés de 2013 à 2017.
  synthese: { declarations: 51000, avoirsMd: 32, encaisseMd: 8, de: 2013, a: 2017, source: "cour2017" },
};

// Recherche publiée, en %, chacune avec sa base. Classe evaluee (AJZ 2019) ou stock (AJZ 2018).
export const PARTS = [
  { cle: "top", nom: "Impôt éludé par les 0,01 % les plus riches", pays: "Norvège, Suède, Danemark", base: "de l'impôt dû", valeur: 25, environ: true, classe: "evaluee", source: "ajz2019" },
  { cle: "aleatoire", nom: "Fraude trouvée par les contrôles aléatoires, à tout niveau de patrimoine", pays: "Norvège, Suède, Danemark", base: "de l'impôt dû", haut: 5, moinsDe: true, classe: "detectee", source: "ajz2019" },
  { cle: "france", nom: "Patrimoine des 0,01 % les plus riches détenu à l'étranger", pays: "France, Espagne, Royaume-Uni, en 2007", base: "de leur patrimoine", bas: 30, haut: 40, classe: "stock", source: "ajz2018" },
];

// Évitement légal : nommé, jamais compté comme une fraude.
export const EVITEMENT = { taux: 0, source: "gter2024", citation: "in a country like France it is closer to 0%", objet: "taux d'imposition personnel effectif des milliardaires, rapporté à leur patrimoine" };
