// Données du chiffrage de la rémunération publique : point d'indice, enseignants, soignants.
// Montants en milliards d'euros par an sauf mention. Chaque valeur cite sa source (SOURCES).

export const SOURCES = {
  senatAvis134: {
    titre: "Sénat, avis n° 134 (2023-2024), tome V, PLF 2024, Fonction publique, C. Di Folco, 23 novembre 2023 : coût des hausses du point de 2022 et 2023 par versant (fiche d'impact du Gouvernement)",
    url: "https://www.senat.fr/rap/a23-134-5/a23-134-51.html",
  },
  dgafpRA2026: {
    titre: "DGAFP, Rapport annuel sur l'état de la fonction publique, Faits et chiffres, édition 2026, octobre 2026 : effectifs par statut (figure 1), salaires des fonctionnaires par versant (figure 10), valeur du point",
    url: "https://www.fonction-publique.gouv.fr/files/files/publications/rapport-annuel/rapport_annuel_2026.pdf",
  },
  insee2023: {
    titre: "Insee Première n° 1998, Le compte des administrations publiques en 2023, 31 mai 2024, figure 4 : rémunérations des salariés",
    url: "https://www.insee.fr/fr/statistiques/8194620",
  },
  insee2024: {
    titre: "Insee Première n° 2054, Le compte des administrations publiques en 2024, 28 mai 2025, figure 4 : rémunérations des salariés",
    url: "https://www.insee.fr/fr/statistiques/8574492",
  },
  insee2025: {
    titre: "Insee, Dépenses par administration publique, données annuelles 2025, 28 août 2026, figures 1 et 2 : rémunérations des salariés",
    url: "https://www.insee.fr/fr/statistiques/2381404",
  },
  an2847: {
    titre: "Assemblée nationale, rapport n° 2847, tome I, commission des finances, 27 mai 2026 : dépenses de personnel 2025 du budget général",
    url: "https://www.assemblee-nationale.fr/dyn/opendata/RAPPANR5L17B2847-tI.html",
  },
  senatPLF2027: {
    titre: "Sénat, commission des finances, rapport général sur le PLF 2027, tome I, version provisoire du 4 novembre 2026, p. 159 : crédits de titre 2 en 2027",
    url: "https://www.senat.fr/fileadmin/Commissions/Finances/2026-2027/PLF_2027/Divers_PLF_2027/Rapport_provisoire_Tome_I.pdf",
  },
  decretCNRACL: {
    titre: "Décret n° 2025-86 du 30 janvier 2025 relatif au taux de cotisations vieillesse des employeurs des agents affiliés à la CNRACL : 34,65 % en 2025, 37,65 % en 2026, 40,65 % en 2027, 43,65 % en 2028",
    url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051070354",
  },
  cnraclTaux: {
    titre: "CNRACL, Calcul des cotisations : taux de contribution employeur 30,65 % de 2020 à 2023, 31,65 % en 2024",
    url: "https://www.cnracl.retraites.fr/employeur/cotisations-declarations/cotisations/calcul-des-cotisations",
  },
  decretCAS: {
    titre: "Décret n° 2025-1341 du 26 décembre 2025 relevant de 4 points le taux de la contribution employeur au CAS Pensions (fonctionnaires civils de l'État), au 1er janvier 2026",
    url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053175170",
  },
  jaunePensions2027: {
    titre: "PLF 2027, annexe Rapport sur les pensions de retraite de la fonction publique, tableau 14 : contribution employeur CAS 74,28 % (2024), 78,28 % (2025), 82,28 % (2026)",
    url: "https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PLF_2027/12-Jaune-2027-Pensions-de-retraite-fonction-publique.pdf",
  },
  plfss2027: {
    titre: "PLFSS pour 2027, rapport annexé : la dernière hausse programmée du taux employeur CNRACL (2028, 3 points) rapporte 1,8 milliard d'euros",
    url: "https://www.securite-sociale.fr/files/live/sites/SSFR/files/medias/PLFSS/2027/PLFSS-pour-2027_depot-AN.pdf",
  },
  papScolaire2027: {
    titre: "PLF 2027, projet annuel de performances, mission Enseignement scolaire, programmes 140 et 141 : coût moyen chargé hors CAS par enseignant et ETPT",
    url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1128234/file/x.pdf",
  },
  rers2026ch2: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 2, fiches 2.02 et 2.05 : classes du premier degré et divisions du second degré, rentrée 2025, public",
    url: "https://www.education.gouv.fr/sites/default/files/document/2-les-etablissementspdf-519279.pdf",
  },
  rers2026ch3: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 3, fiche 3.03 : élèves du premier degré public, rentrée 2025",
    url: "https://www.education.gouv.fr/sites/default/files/document/3-les-eleves-du-premier-degrepdf-519282.pdf",
  },
  rers2026ch4: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 4, fiche 4.01 : élèves du second degré public, rentrée 2025",
    url: "https://www.education.gouv.fr/sites/default/files/document/4-les-eleves-du-second-degrepdf-521305.pdf",
  },
  rers2026ch9: {
    titre: "DEPP, Repères et références statistiques 2026, chapitre 9, fiche 9.13 : heures d'enseignement par élève (H/E), public, 2025-2026",
    url: "https://www.education.gouv.fr/sites/default/files/document/9-les-personnelspdf-519300.pdf",
  },
  depp2601: {
    titre: "DEPP, Note d'information n° 26.01, Taille des classes du premier degré, janvier 2026 : 21,3 élèves par classe en préélémentaire, 20,7 en élémentaire (public, rentrée 2025)",
    url: "https://www.education.gouv.fr/sites/default/files/document/Education_nationale_DEPP_NI%20Taille%20des%20classes%2026-01.pdf-478592.pdf",
  },
  ocdeEAG2025: {
    titre: "OCDE, Regards sur l'éducation 2025, tableau D2.3 : taille moyenne des classes en 2023, UE25 19 en primaire et 21 au collège",
    url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/09/education-at-a-glance-2025_c58fc9ae/1c0d9c79-en.pdf",
  },
  decretORS: {
    titre: "Décret n° 2014-940 du 20 août 2014, article 2 : maximum de service de 18 heures hebdomadaires pour les professeurs certifiés",
    url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000029390906",
  },
  programmeNFP: {
    titre: "Nouveau Front populaire, Contrat de législature, juin 2024",
    url: "https://lafranceinsoumise.fr/wp-content/uploads/2024/06/PROGRAMME-FRONT-POPULAIRE.pdf",
  },
  montaigneNFPpdf: {
    titre: "Institut Montaigne, Législatives 2024, micro-chiffrages du Nouveau Front populaire, juillet 2024",
    url: "https://institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
  },
  montaigneRNpdf: {
    titre: "Institut Montaigne, Législatives 2024, micro-chiffrages du Rassemblement national, juillet 2024",
    url: "https://institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-rn.pdf",
  },
  montaigne19: {
    titre: "Institut Montaigne, Présidentielle 2022, Jean-Luc Mélenchon, Réduire les effectifs à 19 élèves par classe",
    url: "https://www.institutmontaigne.org/presidentielle-2022/jean-luc-melenchon/reduire-les-effectifs-a-19-eleves-par-classe/",
  },
};

// Coût de la hausse de 3,5 % du point en année pleine 2023, Md€ (senatAvis134).
export const FICHE_2023 = { hausse: 3.5, E: 3.6, T: 2.4, H: 1.6 };

// Rémunérations des salariés (D.1), croissance annuelle. État : APUC ; territoriale : APUL ;
// hospitalière : ASSO, où sont classés les hôpitaux publics.
export const CROISSANCE_D1 = {
  2024: { E: 0.0595, T: 0.0329, H: 0.0317 }, // insee2024
  2025: { E: 0.013, T: 0.018, H: 0.034 }, // insee2025
};
export const D1_2025 = { T: 96.9526, H: 88.1818 }; // insee2025

// Titre 2 de l'État, Md€ : masse salariale hors CAS plus contribution au CAS Pensions.
export const TITRE2 = {
  2025: { horsCAS: 107.0, cas: 49.2 }, // an2847, budget général
  2027: { horsCAS: 111.4, cas: 52.8 }, // senatPLF2027, budget général et budgets annexes
};

// Taux employeur CNRACL (cnraclTaux, decretCNRACL).
export const CNRACL = { 2023: 0.3065, 2024: 0.3165, 2025: 0.3465, 2026: 0.3765, 2027: 0.4065, 2028: 0.4365 };
// Taux employeur CAS Pensions, fonctionnaires civils (jaunePensions2027, decretCAS). Pas de décret pour 2027.
export const CAS_CIVILS = { 2025: 0.7828, 2026: 0.8228, 2027: 0.8228 };

// Assiette CNRACL : la hausse de 3 points de 2028 rapporte 1,8 Md€ (plfss2027).
export const ASSIETTE_CNRACL = { rendementMd: 1.8, points: 0.03 };

// Mesures générales 2023 à 2025 hors de la tendance (dgafpRA2026).
export const POINT = { juillet2022: 4.85003, juillet2023: 4.92278 }; // euros par mois
export const POINTS_2024 = 5; // points d'indice majoré au 1er janvier 2024
export const TRAITEMENT_MOYEN_2024 = 2582; // euros par mois, fonctionnaires, figure 10

// Effectifs au 31 décembre 2024, milliers, et traitement brut mensuel moyen des fonctionnaires, euros (dgafpRA2026).
export const EFFECTIFS = {
  T: { fonctionnaires: 1417.1, contractuels: 538.9, traitement: 2194 },
  H: { fonctionnaires: 827.0, contractuels: 270.8, traitement: 2532, brut: 3314 },
};

// Enseignants, PLF 2027 (papScolaire2027). Euros par an.
export const ENSEIGNANTS = {
  premier: { coutHorsCAS: 48944, remuneration: 42746, etpt: 343419 },
  second: { coutHorsCAS: 52248, remuneration: 45007, etpt: 453457 },
  partPrimes: 0.196, // primes des enseignants fonctionnaires (dgafpRA2026)
  service: 18, // heures par semaine (decretORS)
};

// Élèves et classes, rentrée 2025, secteur public (rers2026ch2, ch3, ch4, ch9 ; depp2601).
export const CLASSES = {
  preelementaire: { eleves: 1943611, parClasse: 21.3 },
  elementaire: { eleves: 3316991, parClasse: 20.7 },
  college: { eleves: 2636800, divisions: 100994 + 5953, heuresParEleve: 1.23 },
  lyceeGT: { eleves: 1254800, divisions: 41102, heuresParEleve: 1.25 },
};
export const MOYENNE_UE = { primaire: 19, college: 21 }; // ocdeEAG2025

// Chiffres Montaigne, en comparaison seulement (principe 9).
export const MONTAIGNE = {
  pointNFP: { md: 20, methode: "10 points à 2 Md€ par point", source: "montaigneNFPpdf" },
  classesNFP: { md: 6.8, methode: "chiffrage 2022 du programme Mélenchon : 186 554 recrutements, salaires 2018, bâtiments compris", source: "montaigne19" },
  soignantsNFP: { md: 4.6, methode: "210 000 postes en Ehpad et 183 € net de plus pour 500 000 agents", source: "montaigneNFPpdf" },
  enseignantsRN: { md: 5.8, methode: "aucune méthode publiée", source: "montaigneRNpdf" },
};
