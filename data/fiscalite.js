// Généré par openfisca/chiffrer.py depuis data/fiscalite-entrees.json. Ne pas éditer à la main.
export const FISCALITE = {
  "openfiscaFrance": "177.1.4",
  "annee": 2027,
  "mesures": {
    "tvaEnergie": {
      "bas": 14.82,
      "central": 14.89,
      "haut": 14.97,
      "tauxAvant": 0.2,
      "tauxApres": 0.055
    },
    "tvaEssentiels": {
      "bas": 0.0,
      "central": 0.0,
      "haut": 13.16,
      "siEnVigueur": {
        "bas": 4.2,
        "central": 5.75,
        "haut": 13.16
      },
      "categories": {
        "Nutrition infantile": 0.052,
        "Eau potable": 0.308,
        "Beurres et huiles": 0.195,
        "Laits": 0.157,
        "Sucres et miels": 0.05,
        "Farines": 0.017,
        "Œufs": 0.134,
        "Pâtes, pains, riz et pommes de terre": 1.065,
        "Fruits et légumes frais": 1.068,
        "Viandes et poissons": 1.149
      },
      "hygiene": 1.557,
      "declencheurAtteint": false,
      "prevision2027": 0.018
    },
    "aahSmicNfp": {
      "bas": 9.67,
      "central": 10.15,
      "haut": 10.63,
      "gainMensuel": 530.74,
      "aah2027": 1069.26,
      "allocataires2027": 1518374
    },
    "finFlatTax": {
      "bas": 9.3,
      "central": 11.1,
      "haut": 11.1
    },
    "ir14Tranches": {
      "bas": -8.78,
      "central": 4.05,
      "haut": 6.48,
      "basAlternativeP90": -17.33
    },
    "irMoins30": {
      "bas": 2.45,
      "central": 5.0,
      "haut": 7.54
    },
    "part2eEnfant": {
      "bas": 2.31,
      "central": 3.25,
      "haut": 4.2,
      "basStatique": 2.31,
      "indexationPlafond": 1.1651
    },
    "afFrancais": {
      "bas": 1.27,
      "central": 1.68,
      "haut": 2.08,
      "partCouplesMixtes": 0.4819
    },
    "acciseElectricite": {
      "bas": 5.26,
      "central": 5.3,
      "haut": 5.34
    },
    "successionsRn": {
      "bas": 0.93,
      "central": 0.96,
      "haut": 0.99,
      "calage": [
        0.9475,
        0.8873
      ],
      "alphaPareto": {
        "bas": 1.6968,
        "haut": 1.4495
      }
    },
    "successionsNfp": {
      "bas": -1.44,
      "central": -1.08,
      "haut": -0.72
    },
    "isfClimat": {
      "bas": 2.56,
      "central": 5.39,
      "haut": 8.22,
      "brut2017Modele": 6.33
    },
    "cvae": {
      "bas": 4.07,
      "central": 4.11,
      "haut": 4.11,
      "partRetourIs2023": 0.191
    },
    "dutreil": {
      "bas": 1.11,
      "central": 1.39,
      "haut": 1.68,
      "ratiosDroits": [
        0.303,
        0.2909
      ]
    },
    "demiPartVeuves": {
      "bas": 0.52,
      "central": 1.1,
      "haut": 1.68,
      "gainBas": 502,
      "gainHaut": 571,
      "nouveauxBas": 1039439,
      "nouveauxHaut": 2947972,
      "nonIdentifies": 2134993,
      "gainCasType": 1079
    },
    "partageValeur": {
      "bas": 3.9,
      "central": 4.0,
      "haut": 4.0
    },
    "heuresSup": {
      "bas": 3.18,
      "central": 3.42,
      "haut": 3.42,
      "partSalariale": 0.7192
    },
    "dividendesCotisations": {
      "bas": 6.62,
      "central": 12.81,
      "haut": 19.0,
      "tauxBas": 0.2068,
      "tauxHaut": 0.3613,
      "base2027": 52.58
    },
    "surcotisation": {
      "bas": 0.45,
      "central": 0.5,
      "haut": 0.54,
      "alpha": 2.6358,
      "d9Pareto": 4405,
      "ratioInsee": 0.7428,
      "ratioOpenfisca": 0.7989
    },
    "csgProgressive": {
      "bas": -46.7,
      "central": -43.06,
      "haut": -39.41,
      "ratio": 0.6993,
      "personnes2023": 29688012,
      "modele2023": 84.2,
      "ccss2023": 88.5,
      "casType": 1454,
      "casTypeActuel": 2712
    },
    "medecinsCumul": {
      "bas": 0.26,
      "central": 0.3,
      "haut": 0.34,
      "parMedecinSeul": 22197,
      "parMedecinCouple": 16737
    },
    "lfiSuccessions": {
      "bas": -1.85,
      "central": -1.56,
      "haut": -1.28
    },
    "lfiAah": {
      "bas": 11.49,
      "central": 12.17,
      "haut": 12.85,
      "gainMensuel": 630.74,
      "allocataires2027": 1518374
    },
    "psSuccessions": {
      "bas": -0.57,
      "central": 2.42,
      "haut": 5.41
    },
    "psCsgRfr": {
      "bas": -28.17,
      "central": -20.64,
      "haut": -13.12
    },
    "psAah": {
      "bas": 6.07,
      "central": 6.25,
      "haut": 6.44,
      "gainMensuel": 332.89,
      "allocataires2027": 1518374,
      "cible": 1402.16
    },
    "ecologistesCotisationPss": {
      "bas": 1.55,
      "central": 1.55,
      "haut": 1.55
    },
    "ecologistesIsf": {
      "bas": 0.86,
      "central": 2.2,
      "haut": 3.53
    },
    "ecologistesSuccessions": {
      "bas": 0.18,
      "central": 0.27,
      "haut": 0.36
    },
    "ecologistesIr60": {
      "bas": -0.81,
      "central": 0.98,
      "haut": 2.34
    },
    "ecologistesCvae": {
      "bas": 5.22,
      "central": 5.22,
      "haut": 5.26,
      "plein2027": 9.33
    },
    "ecologistesCsgPoint": {
      "bas": 17.93,
      "central": 17.93,
      "haut": 17.93
    },
    "ecologistesAah": {
      "bas": 4.56,
      "central": 4.66,
      "haut": 4.77,
      "gainMensuel": 250.0,
      "allocataires2027": 1518374
    },
    "modemIrGel": {
      "bas": 2.73,
      "central": 3.39,
      "haut": 4.05
    },
    "modemTvaTauxReduit": {
      "bas": 2.65,
      "central": 4.3,
      "haut": 5.96
    },
    "rnTvaEssentiels": {
      "bas": 4.2,
      "central": 5.75,
      "haut": 13.16
    },
    "rnIrMoins30": {
      "bas": 2.45,
      "central": 5.0,
      "haut": 7.54,
      "plafond2023": 68281
    },
    "rnSuccessionsImmobilier": {
      "bas": 4.2,
      "central": 5.13,
      "haut": 6.06
    },
    "rnSoignantsCumul": {
      "bas": 0.11,
      "central": 0.13,
      "haut": 0.15,
      "bncGeneralistes": 60467,
      "bncInfirmiers": 53376
    }
  }
};

export const ENTREES = {
  "sources": {
    "dgfip53": {
      "titre": "DGFiP Statistiques n° 53, novembre 2026 : l'impôt sur les revenus perçus en 2025, tableau 2",
      "url": "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2026/num53_11/dgfip_stat_53_ir_2025.xlsx"
    },
    "dgfip2042": {
      "titre": "DGFiP, montants déclarés par case de la déclaration n° 2042, revenus 2024",
      "url": "https://data.economie.gouv.fr/explore/dataset/ir-declarations-2042-nat/"
    },
    "dreesAah": {
      "titre": "DREES, Minima sociaux et prestations de solidarité, édition 2025, fiche 26 : l'AAH (tableau 1, fin 2023 ; 1,40 million fin 2024 ; plafond 1 033,32 € au 1er avril 2025)",
      "url": "https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2025-12/MS2025%20-%20Fiche%2026%20-%20L%27allocation%20aux%20adultes%20handicap%C3%A9s%20%28AAH%29.pdf"
    },
    "sdesBilan": {
      "titre": "SDES, Chiffres clés de l'énergie, édition 2026 : bilan énergétique monétaire 2024, ligne « dont TVA »",
      "url": "https://www.statistiques.developpement-durable.gouv.fr/edition-numerique/chiffres-cles-energie/"
    },
    "cgi278": {
      "titre": "Code général des impôts, article 278-0 bis, B, en vigueur au 1er août 2025 : seuls les abonnements aux réseaux de chaleur restent à 5,5 %",
      "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053562844/2025-08-01"
    },
    "programmeRN": {
      "titre": "Rassemblement national, programme des législatives, 25 juin 2024, p. 4 : « Baisse de la TVA sur l'ensemble des produits énergétiques »",
      "url": "https://rassemblementnational.fr/documents/202406-programme.pdf"
    },
    "programmeNFP": {
      "titre": "Nouveau Front populaire, Contrat de législature, 14 juin 2024, p. 9 et 13-14",
      "url": "https://lafranceinsoumise.fr/wp-content/uploads/2024/06/PROGRAMME-FRONT-POPULAIRE.pdf"
    },
    "resf2027": {
      "titre": "Rapport économique, social et financier, PLF 2027, 6 octobre 2026 : tableau 1 p. 88 (IPC 2026 +2,1 %, 2027 +1,8 %), tableau 7 p. 190 (consommation des ménages en valeur 2025 +1,2 %, 2026 +2,6 %, 2027 +2,8 %)",
      "url": "https://www.tresor.economie.gouv.fr/Articles/03454e04-445d-4ce6-832b-cff601a11485/files/56839f98-37fc-48d8-b502-81cac5a48cad"
    },
    "creObservatoire": {
      "titre": "CRE, Observatoire des marchés de détail, T4 2024, figure 21 p. 34 : abonnement 152 € sur une facture de 756 € TTC (Base 6 kVA, 2 400 kWh)",
      "url": "https://www.cre.fr/fileadmin/Documents/Rapports_et_etudes/2025/Observatoire_T4_2024.pdf"
    },
    "creGaz": {
      "titre": "CRE, données ouvertes des tarifs de référence GRDF, décembre 2024 (HT) : part de l'abonnement dans la facture HT, 16,9 % à 14 MWh, 20,0 % à 11,37 MWh (usage chauffage)",
      "url": "https://www.cre.fr/fileadmin/Documents/Open_data/Marches_de_detail/OPEN_DATA_GRDF.xlsx"
    },
    "comiteCapital2": {
      "titre": "France Stratégie, Comité d'évaluation des réformes de la fiscalité du capital, deuxième rapport, octobre 2020, p. 12 : dividendes déclarés par les ménages 14 Md€ en 2017, 23 Md€ en 2018",
      "url": "https://www.strategie-plan.gouv.fr/publications/comite-devaluation-reformes-de-fiscalite-capital-deuxieme-rapport"
    },
    "lfiCF748": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-CF748, 13 octobre 2024, déposé par le groupe LFI-NFP (membre du Nouveau Front populaire) : barème de l'impôt sur le revenu en 14 tranches, rejeté",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/CION_FIN/CF748.pdf"
    },
    "erfs2023": {
      "titre": "Insee-DGFiP-Cnaf-Cnav-CCMSA, enquête Revenus fiscaux et sociaux 2023, tableaux DIS03MD (ménages dont la personne de référence a moins de 30 ans, revenu déclaré médian par tranche de niveau de vie, part dans l'ensemble des ménages) et T12 (29 769 milliers de ménages)",
      "url": "https://www.insee.fr/fr/statistiques/8731692"
    },
    "inseeIpc2025": {
      "titre": "Insee, Informations rapides, indice des prix à la consommation, moyenne annuelle 2025 : +0,9 % en 2025, après +2,0 % en 2024 (15 janvier 2026)",
      "url": "https://www.insee.fr/fr/statistiques/8726461"
    },
    "programmeRNjeunes": {
      "titre": "Rassemblement national, programme des législatives, 25 juin 2024, p. 10 : « Supprimer l'impôt sur le revenu des jeunes de moins de 30 ans »",
      "url": "https://rassemblementnational.fr/documents/202406-programme.pdf"
    },
    "programmeRNfamille": {
      "titre": "Rassemblement national, programme des législatives, 25 juin 2024, p. 9 : « Instituer une part fiscale complète dès le deuxième enfant » ; p. 6 : « Réserver les allocations familiales aux Français »",
      "url": "https://rassemblementnational.fr/documents/202406-programme.pdf"
    },
    "rnI2460": {
      "titre": "Assemblée nationale, PLF 2023, amendement n° I-2460, 6 octobre 2022, déposé par Mme Le Pen et le groupe Rassemblement national : une part fiscale pleine dès le deuxième enfant (article 194 du CGI), rejeté",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/0273A/AN/2460.pdf"
    },
    "rn2128": {
      "titre": "Assemblée nationale, PLFSS 2026, amendement n° 2128, 31 octobre 2025, déposé par M. Delannoy et le groupe Rassemblement national : prestations familiales ouvertes aux foyers dont au moins un parent est de nationalité française (définition reprise, pas l'extension à toutes les prestations)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1907/AN/2128.pdf"
    },
    "igf2021": {
      "titre": "IGF et IGAS, Revue des dépenses socio-fiscales en faveur de la politique familiale, juillet 2021, annexe III, tableau 2 : coût budgétaire du quotient familial par nombre d'enfants (2019 sur les revenus 2018)",
      "url": "https://igas.gouv.fr/sites/igas/files/2024-04/Revue%20des%20d%C3%A9penses%20socio-fiscales%20en%20faveur%20de%20la%20politique%20familiale.pdf"
    },
    "cnafDcf2024": {
      "titre": "Cnaf, Rapport du directeur comptable et financier sur les comptes 2024, p. 24-25 : allocations familiales 13 659 317 459 €",
      "url": "https://www.caf.fr/sites/default/files/medias/cnaf/Professionnels/Nous_connaitre/textes_de_reference/etats_financiers/2024/Rapport_du_Dcf_sur_les_comptes_2024.pdf"
    },
    "cnafAfSitfam": {
      "titre": "Cnaf, data.caf.fr, AF : répartition des allocataires selon la majoration et la situation familiale, national, décembre 2024 (montants mensuels)",
      "url": "https://data.caf.fr/explore/dataset/af_s_majo_sitfam_d_nat/"
    },
    "rp2023Familles": {
      "titre": "Insee, recensement de la population 2023, familles selon le nombre d'enfants de moins de 25 ans et la nationalité de la personne de référence de la famille (Melodi DS_RP_TD_FAMILLE_NBENF_COMP, France hors Mayotte)",
      "url": "https://api.insee.fr/melodi/data/DS_RP_TD_FAMILLE_NBENF_COMP?GEO=2026-FRANCE-F"
    },
    "inseeNaissances2025": {
      "titre": "Insee, naissances selon la nationalité des parents, 2025 : 87 936 de deux parents étrangers, 94 547 d'un parent français et d'un parent étranger (6 juillet 2026)",
      "url": "https://www.insee.fr/fr/statistiques/2381382"
    },
    "inseeES467": {
      "titre": "Insee, Économie et statistique n° 467-468, 2014, Cabannes, Houdré et Landais, « Comment le revenu imposable des ménages répond-il aux variations des taux marginaux supérieurs de l'impôt sur le revenu ? » : élasticité compensée du revenu imposable au taux de rétention, revenus 1998-2004, 0,02 pour l'ensemble des ménages ; tableau 4, p. 156-157, modèle 6 : 0,01 de P10 à P60, 0,00 de P60 à P90, 0,31 de P90 à P100 (modèle 5 : 0,50)",
      "url": "https://www.insee.fr/fr/statistiques/fichier/2122577/ES467F.pdf"
    },
    "creTrve2024": {
      "titre": "CRE, délibération n° 2024-05 du 18 janvier 2024 portant proposition des tarifs réglementés de vente d'électricité : +0,16 % TTC pour les clients résidentiels avec l'accise maintenue à 1 €/MWh, +10,00 % TTC avec l'accise à 22,16 €/MWh",
      "url": "https://cre.fr/content/download/28458/file/240118_2024-05_TRVE_2024.pdf"
    },
    "lfiCF1312": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-CF1312, 13 octobre 2024, déposé par M. Coquerel et le groupe LFI-NFP (membre du Nouveau Front populaire) : accise sur l'électricité ramenée à 1 €/MWh pour les particuliers et 0,5 €/MWh pour les professionnels, tombé",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/CION_FIN/CF1312.pdf"
    },
    "dgddiAccise2026": {
      "titre": "DGFiP, notice 2040-TIC-NOT-SD 2026, cadre 1 : accise sur l'électricité, 30,62 €/MWh ménages et assimilés, 26,35 €/MWh entreprises et assimilées, à compter du 1er août 2026",
      "url": "https://www.impots.gouv.fr/sites/default/files/formulaires/2040-tic-sd/2026/2040-tic-sd_5322.pdf"
    },
    "vm2026": {
      "titre": "PLF 2026, Évaluation des voies et moyens, tome I : accise sur l'électricité (ligne 1503) nette 5 346 M€ en 2026 ; mutations à titre gratuit, successions (ligne 1706) 16,0 Md€ en 2024 ; IFI (ligne 1406) 2 965 M€ en 2025",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1087930/file/PLF%202026%20-%20V%26M%20TI%20-%20Evaluations%20des%20recettes.pdf"
    },
    "creObservatoireConso": {
      "titre": "CRE, Observatoire des marchés de détail, T4 2024 : consommation annualisée, 143 TWh résidentiels et 37 TWh petits sites non résidentiels (≤ 36 kVA), 43 et 179 TWh au-delà",
      "url": "https://www.cre.fr/fileadmin/Documents/Rapports_et_etudes/2025/Observatoire_T4_2024.pdf"
    },
    "ccSuccessions2024": {
      "titre": "Cour des comptes, Les droits de succession, 25 septembre 2024, annexe 7 (microsimulation DG Trésor, 2018 : 88,4 Md€ transmis aux enfants, 7,1 Md€ de droits, 13,4 Md€ de droits en tout) et p. 67 (24 % des héritiers en ligne directe imposés, droits moyens 6 835 €)",
      "url": "https://www.ccomptes.fr/sites/default/files/2024-09/20240925-Droits-de-succession--_1.pdf"
    },
    "caeFocus77": {
      "titre": "Conseil d'analyse économique, Focus n° 77, Repenser l'héritage : analyses supplémentaires, 2021, tableaux 2 et 3 : quantiles des héritages (DMTG 2010 : 0,1 % à 1 243 896 €, moyenne au-delà 4 010 991 € ; héritiers ISF 2017 : 1 267 692 €, moyenne au-delà 3 087 108 €)",
      "url": "https://cae-eco.fr/static/pdf/cae-focus077-2021.pdf"
    },
    "rnI3389": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-3389, 19 octobre 2024, déposé par M. Tanguy et le groupe Rassemblement national : abattement en ligne directe porté de 100 000 € à 120 000 € (article 779 du CGI)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/3389.pdf"
    },
    "lfiI2677": {
      "titre": "Assemblée nationale, PLF 2026, amendement n° I-2677, 22 octobre 2025, déposé par le groupe LFI-NFP (membre du Nouveau Front populaire) : barème en ligne directe en 17 tranches, 100 % au-delà de 12 000 000 €, abattement 120 000 €, rejeté",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/1906A/AN/2677.pdf"
    },
    "lfiI1933": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-1933, 18 octobre 2024, déposé par M. Tavel et le groupe LFI-NFP (membre du Nouveau Front populaire) : ISF de 0,5 % à 5 %, seuil 1,3 M€, volet climatique, rejeté",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/1933.pdf"
    },
    "dgfipIsf2017": {
      "titre": "DGFiP, ISF 2017 : nombre de redevables, patrimoine net taxable moyen et impôt net moyen par taux marginal",
      "url": "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/1_statistiques/1_impots_particuliers/ifi_isf/isf_taux_marginal.xls"
    },
    "ccIfi2024": {
      "titre": "Cour des comptes, L'impôt sur la fortune immobilière, janvier 2024, p. 11 : en 2017, ISF brut 6,4 Md€ avant réductions et plafonnement, recette nette 4,2 Md€, 358 000 foyers",
      "url": "https://www.ccomptes.fr/sites/default/files/2024-01/20240125-S2023-1489_L---Imp--t-sur-la-fortune-immobili--re.pdf"
    },
    "dgfipIfi2025": {
      "titre": "DGFiP Statistiques n° 45, avril 2026, l'impôt sur la fortune immobilière en 2025 : 193 600 foyers, indice du nombre de foyers 145,9 en 2025 (base 100 en 2018)",
      "url": "https://www.impots.gouv.fr/dgfip-statistiques-limpot-sur-la-fortune-immobiliere-en-2025"
    },
    "fsCapital2023": {
      "titre": "France Stratégie, Comité d'évaluation des réformes de la fiscalité du capital, rapport final, octobre 2023, p. 198, graphique 59 : départs et retours de redevables, environ 950 départs et 370 retours par an en moyenne de 2011 à 2016",
      "url": "https://www.strategie-plan.gouv.fr/publications/comite-devaluation-reformes-de-fiscalite-capital-rapport-final"
    },
    "dgfipIs2025": {
      "titre": "DGFiP Statistiques n° 51, septembre 2026, l'impôt sur le bénéfice 2025 des entreprises, tableau 2 : grandes entreprises, résultat fiscal 59,44 Md€ ; DGFiP Statistiques n° 06, mai 2022 : 22,3 Md€ en 2020, −65,12 % sur 2019",
      "url": "https://www.impots.gouv.fr/sites/default/files/media/9_statistiques/0_etudes_et_stats/0_publications/dgfip_statistiques/2026/num51_09/dgfip_stat_51_is-2025.xlsx"
    },
    "carmfCumul2026": {
      "titre": "CARMF, Chiffres clés 2026, Médecins en cumul retraite / activité libérale, 15 septembre 2026 : 15 322 au 1er juillet 2026 (15 060 au 1er juillet 2025), retraite moyenne 43 140 € par an",
      "url": "https://www.carmf.fr/page.php?page=chiffrescles/stats/2026/med_cumul.htm"
    },
    "carmfCumul2025": {
      "titre": "CARMF, Chiffres clés 2025, Médecins en cumul retraite / activité libérale, 31 juillet 2025 : 14 285 au 1er janvier 2025",
      "url": "https://www.carmf.fr/page.php?page=chiffrescles/stats/2025/med_cumul.htm"
    },
    "an476": {
      "titre": "Assemblée nationale, rapport n° 476 sur la proposition de loi n° 263 (RN), 23 octobre 2024, p. 15 : BNC moyen de 64 000 € des médecins libéraux en cumul emploi-retraite en 2024, selon la DSS ; p. 18 : 683 infirmiers libéraux en cumul emploi-retraite en 2023, selon la DSS",
      "url": "https://www.assemblee-nationale.fr/dyn/17/rapports/cion_fin/l17b0476_rapport-fond"
    },
    "lfiI2359": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-2359, 18 octobre 2024, déposé par M. Bompard et le groupe LFI-NFP (membre du Nouveau Front populaire) : contribution sur les bénéfices exceptionnels, chiffre d'affaires au-delà de 750 M€, résultat au-delà de 1,25 fois la moyenne 2017-2019, taux 20, 25 et 33 %",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/2359.pdf"
    },
    "lfiI2395": {
      "titre": "Assemblée nationale, PLF 2025, amendement n° I-2395, 18 octobre 2024, déposé par M. Guiraud et le groupe LFI-NFP (membre du Nouveau Front populaire) : taxe sur les transactions financières à 0,1 % sur tout achat ou vente de titre et 0,01 % du notionnel des dérivés, rejeté",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/2395.pdf"
    },
    "plf2027EtatA": {
      "titre": "Projet de loi de finances pour 2027, n° 3210, état A, lignes 1497 (CVAE) et 1705 (droits de donation), octobre 2026",
      "url": "https://www.assemblee-nationale.fr/17/pdf/projets/pl3210.pdf"
    },
    "vm2026t1Cvae": {
      "titre": "PLF 2026, Évaluations des voies et moyens, tome I, ligne 1497 (CVAE), octobre 2025",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1087930/file/PLF%202026%20-%20V%26M%20TI%20-%20Evaluations%20des%20recettes.pdf"
    },
    "an292Cvae": {
      "titre": "Assemblée nationale, rapport n° 292, tome II, PLF 2023, article sur la suppression de la CVAE, p. 225 (coût brut et net de l'impôt sur les sociétés, d'après l'évaluation préalable)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/rapports/cion_fin/l16b0292-tii_rapport-fond.pdf"
    },
    "rnI817": {
      "titre": "Amendement n° I-817, PLF 2025, J.-P. Tanguy et le groupe Rassemblement national, 17 octobre 2024 (suppression du report de la suppression de la CVAE)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/817"
    },
    "pap2027Economie": {
      "titre": "PLF 2027, projet annuel de performances, mission Économie, programme 134, dépense fiscale 520110 (art. 787 B et 787 C du CGI), p. 38, octobre 2026",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1128228/file/x.pdf"
    },
    "ccDutreil2025": {
      "titre": "Cour des comptes, Le pacte Dutreil : un dispositif fiscal en forte croissance à mieux cibler, 18 novembre 2025, p. 47, 54 et 57",
      "url": "https://www.ccomptes.fr/sites/default/files/2025-11/20251118-Pacte-Dutreil.pdf"
    },
    "rnI867": {
      "titre": "Amendement n° I-867, PLF 2025, F. Allisio et le groupe Rassemblement national, 17 octobre 2024 (exonération totale contre un engagement de dix ans)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0324A/AN/867"
    },
    "rnCF41": {
      "titre": "Amendements n° I-CF41 (2 octobre 2023) et I-3481 (13 octobre 2023), PLF 2024, groupe Rassemblement national (abattement des grands-parents à 100 000 €, rappel fiscal à dix ans)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1680A/CION_FIN/CF41"
    },
    "pap2027Solidarite": {
      "titre": "PLF 2027, projet annuel de performances, mission Solidarité, insertion et égalité des chances, dépense fiscale 110102 (art. 195-1 a, b, e du CGI), p. 35, octobre 2026",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1128278/file/x.pdf"
    },
    "senat99Plf2009": {
      "titre": "Sénat, rapport général n° 99 (2008-2009), PLF 2009, tome III, p. 85 (demi-part des personnes seules ayant eu un enfant : plus de 4,3 millions de ménages en 2007, 1,7 Md€ pour 2009)",
      "url": "https://www.senat.fr/rap/l08-099-3-1/l08-099-3-11.pdf"
    },
    "rnI2563": {
      "titre": "Amendement n° I-2563, PLF 2024, groupe Rassemblement national, 12 octobre 2023 (art. 195-1 a, b, e sans la condition de cinq ans)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1680A/AN/2563"
    },
    "inseeSlPers3": {
      "titre": "Insee, recensement de la population 2022, séries longues, tableau SL_PERS3, feuille France effectifs : personnes veuves qui ne vivent pas en couple, 18 ans ou plus",
      "url": "https://www.insee.fr/fr/statistiques/fichier/8613715/SL_PERS3%202022%20series%20longues.xlsx"
    },
    "inseePortraitSocial2013": {
      "titre": "Insee, France, portrait social, édition 2013, dossier fécondité, p. 94-95 : part des femmes et des hommes sans enfant par génération",
      "url": "https://www.insee.fr/fr/statistiques/fichier/1288287/FPORSOC13g_D1_fecondite.pdf"
    },
    "plfss2027a4": {
      "titre": "PLFSS 2027, annexe 4, Présentation des mesures de réduction et d'exonération de cotisations, tableau 9 (coût des exemptions d'assiette, p. 29) et tableaux 22 et 24 (heures supplémentaires, p. 52 et 55), octobre 2026",
      "url": "https://www.securite-sociale.fr/files/live/sites/SSFR/files/medias/PLFSS/2027/PLFSS2027-Annexe4-VDEF.pdf"
    },
    "nfpN2625": {
      "titre": "Amendement n° 2625, PLFSS 2024, groupe LFI-NUPES, 20 octobre 2023 (dividendes, intéressement et participation dans l'assiette des cotisations, article L. 242-1 du code de la sécurité sociale)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1682/AN/2625"
    },
    "nfpN106": {
      "titre": "Amendement n° 106, PLFSS 2024, groupe Socialistes et apparentés, 9 octobre 2023 (intéressement, participation et abondement dans l'assiette des cotisations)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1682/AN/106"
    },
    "nfpN103": {
      "titre": "Amendements n° 103 et n° 104, PLFSS 2024, groupe Socialistes et apparentés, 9 octobre 2023 (CSG progressive à sept taux)",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1682/AN/103"
    },
    "socN91": {
      "titre": "Amendement n° 91, PLFSS 2025, O. Godard et le groupe Socialistes et apparentés, 13 octobre 2024 (surcotisation vieillesse au-delà de quatre plafonds)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/0325/AN/91"
    },
    "inseeIp2132": {
      "titre": "Insee Première n° 2132, Salaires dans le secteur privé en 2025, octobre 2026, figures 1 et 4 (95e et 99e centiles, salaires bruts et nets des cadres)",
      "url": "https://www.insee.fr/fr/statistiques/fichier/9087193/ip2132.pdf"
    },
    "inseeBts2023": {
      "titre": "Insee, Base Tous salariés 2023, fichier détail postes (FD_POSTAN_2023), mars 2026 : postes en équivalent temps plein du secteur privé",
      "url": "https://www.insee.fr/fr/statistiques/8730395"
    },
    "ccss2026": {
      "titre": "Commission des comptes de la Sécurité sociale, octobre 2026, fiche 1.3, tableau 1 (rendement de la CSG par assiette) et plafond de la Sécurité sociale (p. 53)",
      "url": "https://www.securite-sociale.fr/files/live/sites/SSFR/files/medias/CCSS/2026/CCSS-octobre-2026_assemble_VDEF.pdf"
    },
    "douane2025": {
      "titre": "Direction générale des douanes, Résultats du commerce extérieur de la France pour l'année 2025, février 2026 : importations CAF",
      "url": "https://www.douane.gouv.fr/actualites/resultats-du-commerce-exterieur-de-la-france-pour-le-mois-de-decembre-et-pour-lannee"
    },
    "inseeBtsSalaries2023": {
      "titre": "Insee, Base Tous salariés 2023, fichier détail salariés (FD_SALAAN_2023), mars 2026 : salaire net total de l'année par personne, en tranches (TRNNETO), pondéré (POND), postes annexes compris",
      "url": "https://www.insee.fr/fr/statistiques/8730395"
    },
    "inseeConsoProduits2023": {
      "titre": "Insee, Indice des prix à la consommation, documentation des pondérations : montant de dépense de consommation des ménages en 2023 par produit de la comptabilité nationale (compte semi-définitif, M€ TTC, secteur S14B), et matrice de passage des produits aux postes de l'IPC (coefficients 2025)",
      "url": "https://www.insee.fr/fr/metadonnees/source/indicateur/p1653/processus-statistique"
    },
    "inseeIpcPonderations2026": {
      "titre": "Insee, Calcul de l'IPC en 2026 : pondérations élémentaires par variété (poste 13.1.2.0.5, articles d'hygiène à base de papier ou de coton)",
      "url": "https://www.insee.fr/fr/metadonnees/source/fichier/ponderations-elementaires-IPC-2026_.xls"
    },
    "inseeConsoFonction2025": {
      "titre": "Insee, Comptes de la Nation 2025, dépense de consommation des ménages par fonction (COICOP), prix courants, T_CONSO_EFF_FONCTION, feuille MEURcour",
      "url": "https://www.insee.fr/fr/statistiques/fichier/8988813/T_CONSO_EFF_FONCTION_fr.xlsx"
    },
    "rnAmdt16": {
      "titre": "Assemblée nationale, amendement n° 16 à la proposition de loi n° 1019 « Mieux manger en soutenant les Français face à l'inflation », Mme Galzy, Mme Le Pen, M. Tanguy et les députés du groupe Rassemblement national, 30 mars 2023 (rejeté) : liste des produits exonérés de TVA",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1019/AN/16"
    },
    "rnI2764": {
      "titre": "Assemblée nationale, amendement n° I-2764 au projet de loi de finances pour 2024, M. Tanguy et les membres du groupe Rassemblement national, 13 octobre 2023 : taux de 0 % sur une liste de produits de première nécessité pour l'alimentation et l'hygiène fixée par décret",
      "url": "https://www.assemblee-nationale.fr/dyn/16/amendements/1680A/AN/2764"
    },
    "programmeRNtvaEssentiels": {
      "titre": "Rassemblement national, programme des législatives 2024 : « Protéger le pouvoir d'achat en cas de forte inflation par la suspension de la TVA sur une centaine de produits de première nécessité »",
      "url": "https://rassemblementnational.fr/documents/202406-programme.pdf"
    },
    "lfiAvc2026Economie": {
      "titre": "La France insoumise, L'Avenir en commun, 5e édition, « Une économie au service des besoins », chapitre 2, 6 novembre 2026",
      "url": "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2"
    },
    "lfiAvc2026Secu": {
      "titre": "La France insoumise, L'Avenir en commun, 5e édition, « Mettre en sécurité sociale », chapitre 2, 6 novembre 2026",
      "url": "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2"
    },
    "psProjet2026": {
      "titre": "Parti socialiste, « Le Projet socialiste », 2026, parties « Refaire société » et « S'épanouir à égalité »",
      "url": "https://projet-socialiste.fr/projet/"
    },
    "ppl3252": {
      "titre": "Proposition de loi n° 3252, groupe Socialistes et apparentés, 6 octobre 2026, articles 1er (CSG sur les revenus d'activité) et 2 (droits de mutation à titre gratuit)",
      "url": "https://www.assemblee-nationale.fr/17/pdf/propositions/pion3252.pdf"
    },
    "ecoProg2026": {
      "titre": "Les Écologistes, « Pour une prospérité écologique », programme, juillet 2026, pages 66 à 68, 117 et 143 du PDF",
      "url": "https://lesecologistes.fr/document/3N4JsAEmq6vsx42IITGNZa/vdef-programme-1.pdf"
    },
    "ecoI54": {
      "titre": "Amendement I-54, PLF 2027, groupe Écologiste et social, 5 octobre 2026, articles 885 B, 885 V et 885 V bis (fractions socle et chapeau)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/54.pdf"
    },
    "ecoICF178": {
      "titre": "Amendement I-CF178, PLF 2027, groupe Écologiste et social, 2 octobre 2026, tableau I de l'article 777 du CGI",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/CION_FIN/CF178.pdf"
    },
    "renAttalStabilite": {
      "titre": "Gabriel Attal, programme, « Loi de stabilité fiscale », 2026",
      "url": "https://attalpresident.fr/programme/mesures/loi-de-stabilite-fiscale"
    },
    "modem2027": {
      "titre": "Mouvement démocrate, « Budget 2027 : le pacte des générations », dossier de presse, pages 8 et 11 du PDF",
      "url": "https://www.mouvementdemocrate.fr/system/files/documents/VBQDossier_de_presse_%C2%B7_Budget_2027_%C2%B7_Le_pacte_des_ge%CC%81ne%CC%81rations.pdf"
    },
    "senat156Plf2027": {
      "titre": "Sénat, rapport général n° 156 (2026-2027) sur le PLF 2027, tome II, fascicule 1, article 2 : indexation de 2,1 % du barème, coût évalué par le Gouvernement à 4,2 Md€ en 2027 par rapport à un gel",
      "url": "https://www.senat.fr/rap/l26-156-21/l26-156-211.pdf"
    },
    "inseeIp2117": {
      "titre": "Insee Première n° 2117, Niveau de vie et pauvreté en 2024, 9 juillet 2026 : seuil de pauvreté à 60 % du niveau de vie médian, 1 337 € par mois",
      "url": "https://www.insee.fr/fr/statistiques/9019316"
    },
    "ofCsgRetraite": {
      "titre": "OpenFisca-France, variable csg_deductible_retraite (formula_2019) et paramètres csg.remplacement.seuils",
      "url": "https://github.com/openfisca/openfisca-france"
    },
    "lfiI1085": {
      "titre": "Amendement I-1085, PLF 2027, groupe La France insoumise, 8 octobre 2026 : abattement en ligne directe de 150 000 €, taux de 100 % au-delà de 12 000 000 €, rappel des donations sans limite de durée",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/1085.pdf"
    },
    "lfiI1069": {
      "titre": "Amendement I-1069, PLF 2027, groupe La France insoumise, 8 octobre 2026 : ISF au-delà de 1 300 000 €, barème de 0,5 % à 5 % (article 885 U)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/1069.pdf"
    },
    "lfi1433": {
      "titre": "Amendement n° 1433, PLF 2026 (nouvelle lecture), groupe La France insoumise, 9 janvier 2026 : barème de l'impôt sur le revenu à 14 tranches, de 5 % à 70 %",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/2247/AN/1433.pdf"
    },
    "cbRn2027": {
      "titre": "Groupe Rassemblement national, contre-budget 2027 (base PLF / PLFSS 2027), dossier, « Travaux parlementaires octobre 2026 », pages 4, 6 et 12 du PDF",
      "url": "https://back.deputes-rn.fr/wp-content/uploads/2026/10/GRN-CONTRE-BUDGET-2027-DOSSIER.pdf"
    },
    "rnI662": {
      "titre": "Assemblée nationale, amendement I-662, PLF 2027 (n° 3210), groupe RN, 8 octobre 2026 (rejeté) : condition de cinq ans de la demi-part supprimée (art. 195-1 a, b, e CGI)",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/662.pdf"
    },
    "rnI635": {
      "titre": "Assemblée nationale, amendement I-635, PLF 2027 (n° 3210), Mme Le Pen et le groupe RN, 8 octobre 2026 (rejeté) : TVA à 5,5 % sur le gaz, l'électricité, le fioul et les carburants",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/635.pdf"
    },
    "rnI672": {
      "titre": "Assemblée nationale, amendement I-672, PLF 2027 (n° 3210), groupe RN, 8 octobre 2026 (rejeté) : CVAE supprimée à compter du 1er janvier 2027",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/672.pdf"
    },
    "rnI1475": {
      "titre": "Assemblée nationale, amendement I-1475, PLF 2027 (n° 3210), groupe RN, 9 octobre 2026 (rejeté) : exonération Dutreil portée de 75 % à 100 %",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/1475.pdf"
    },
    "rnI661": {
      "titre": "Assemblée nationale, amendement I-661, PLF 2027 (n° 3210), groupe RN, 8 octobre 2026 (rejeté) : revenus libéraux des médecins généralistes et des infirmiers en cumul emploi-retraite exonérés d'impôt sur le revenu",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3210A/AN/661.pdf"
    },
    "rnCF16": {
      "titre": "Assemblée nationale, amendement CF16 à la proposition de loi n° 3374, commission des finances, Mme Roy et des députés du groupe RN, 20 novembre 2026 (rejeté) : 300 000 € de biens immobiliers retirés de l'assiette des droits de succession, en plus de l'abattement de 100 000 €",
      "url": "https://www.assemblee-nationale.fr/dyn/17/amendements/3374/CION_FIN/CF16.pdf"
    },
    "rnPpl1626": {
      "titre": "Assemblée nationale, proposition de loi n° 1626, Mme Parmentier et le groupe RN, 24 juin 2025 : TVA à 0 % sur l'alimentation et l'hygiène des bébés, rappel du panier de 100 produits de première nécessité",
      "url": "https://www.assemblee-nationale.fr/17/pdf/propositions/pion1626.pdf"
    },
    "inseeHvp2024": {
      "titre": "Insee Résultats, Patrimoine et endettement des ménages en 2024 (enquête Histoire de vie et Patrimoine 2023-2024), 26 février 2026 : montant de patrimoine brut moyen et décomposition par dixième de patrimoine brut (fichier hvp_mtpatbrut_composante_det, feuille PATBRUT)",
      "url": "https://www.insee.fr/fr/statistiques/fichier/8736842/hvp_mtpatbrut_composante_det.xlsx"
    },
    "carmfCumul2024": {
      "titre": "CARMF, Chiffres clés 2024, Médecins en cumul retraite / activité libérale : BNC 2022 des médecins conventionnés en cumul, médecine générale 64 780 € (4 932 médecins), ensemble 69 182 € (10 967 médecins)",
      "url": "https://www.carmf.fr/page.php?page=chiffrescles/stats/2024/med_cumul.htm"
    },
    "inseeEri2025": {
      "titre": "Insee Références, Emploi et revenus des indépendants, édition 2025, fiche 2.8, tableau 2 : revenu d'activité mensuel moyen des infirmiers et sages-femmes non salariés en 2022, 4 120 €",
      "url": "https://www.insee.fr/fr/statistiques/fichier/8376581/ERI2025-F22.pdf"
    },
    "inseeIpc2023": {
      "titre": "Insee, Informations rapides n° 7, 12 janvier 2024 : prix à la consommation, +4,9 % en moyenne annuelle en 2023",
      "url": "https://www.insee.fr/en/statistiques/7750175"
    }
  },
  "ir2025": {
    "source": "dgfip53",
    "foyers": 42100000,
    "cellules": [
      {
        "nom": "1er dixième",
        "part": 0.1,
        "rfrParPart": 202.3,
        "horsBareme": 3.4,
        "impotBareme": 15.4
      },
      {
        "nom": "2e dixième",
        "part": 0.1,
        "rfrParPart": 4963.1,
        "horsBareme": 6.5,
        "impotBareme": 22.4
      },
      {
        "nom": "3e dixième",
        "part": 0.1,
        "rfrParPart": 9595.5,
        "horsBareme": 8.9,
        "impotBareme": 7.0
      },
      {
        "nom": "4e dixième",
        "part": 0.1,
        "rfrParPart": 12873.4,
        "horsBareme": 11.7,
        "impotBareme": 5.7
      },
      {
        "nom": "5e dixième",
        "part": 0.1,
        "rfrParPart": 15772.7,
        "horsBareme": 14.4,
        "impotBareme": 106.4
      },
      {
        "nom": "6e dixième",
        "part": 0.1,
        "rfrParPart": 18531.1,
        "horsBareme": 19.6,
        "impotBareme": 516.3
      },
      {
        "nom": "7e dixième",
        "part": 0.1,
        "rfrParPart": 21491.0,
        "horsBareme": 27.0,
        "impotBareme": 1147.1
      },
      {
        "nom": "8e dixième",
        "part": 0.1,
        "rfrParPart": 25281.9,
        "horsBareme": 39.8,
        "impotBareme": 2065.6
      },
      {
        "nom": "9e dixième",
        "part": 0.1,
        "rfrParPart": 31568.2,
        "horsBareme": 74.1,
        "impotBareme": 3980.6
      }
    ],
    "haut": {
      "dixieme": {
        "rfrParPart": 64162.2,
        "horsBareme": 1801
      },
      "centieme": {
        "rfrParPart": 193084.9,
        "horsBareme": 14353
      },
      "millieme": {
        "rfrParPart": 726806.1,
        "horsBareme": 88724
      }
    },
    "tauxPfu": 0.128
  },
  "capital2024": {
    "source": "dgfip2042",
    "dividendes2DC": 50135523805,
    "interets2TR": 10427796608,
    "plusValues3VG": 18777476227
  },
  "partsParFoyer": {
    "bas": 1.5,
    "haut": 2.2
  },
  "aah": {
    "source": "dreesAah",
    "allocatairesFin2024": 1400000,
    "croissanceAnnuelle": 0.033,
    "partTauxReduit": 0.4,
    "plafondAvril2025": 1033.32,
    "cibleNfp": 1600
  },
  "tvaEnergie2024": {
    "source": "sdesBilan",
    "produitsPetroliersMd": 9.6623,
    "electriciteMd": 6.1733,
    "gazMd": 1.9835,
    "partAbonnement": {
      "source": "creObservatoire, creGaz",
      "electricite": {
        "bas": 0.201,
        "haut": 0.223
      },
      "gaz": {
        "bas": 0.169,
        "haut": 0.2
      }
    }
  },
  "tvaEssentiels": {
    "source": "inseeConsoProduits2023",
    "sourceListe": "rnAmdt16",
    "sourcePerimetre": "rnI2764",
    "postes2023": {
      "11111": {
        "libelle": "Riz",
        "md2023": 750.6
      },
      "11121": {
        "libelle": "Farines et autres céréales",
        "md2023": 302.6
      },
      "11131": {
        "libelle": "Pain",
        "md2023": 13366.2
      },
      "11141": {
        "libelle": "Pâtisserie fraîche",
        "md2023": 5476.9
      },
      "11142": {
        "libelle": "Pâtisserie surgelée",
        "md2023": 547.7
      },
      "11143": {
        "libelle": "Viennoiserie",
        "md2023": 1408.3
      },
      "11144": {
        "libelle": "Biscottes et pains durs",
        "md2023": 1322.2
      },
      "11145": {
        "libelle": "Biscuits et gâteaux",
        "md2023": 3563.9
      },
      "11146": {
        "libelle": "Pâtisserie de conservation",
        "md2023": 3677.8
      },
      "11151": {
        "libelle": "Pizzas, quiches et plats cuisinés à base de céréales",
        "md2023": 3177.4
      },
      "11161": {
        "libelle": "Pâtes alimentaires et couscous",
        "md2023": 2835.7
      },
      "11171": {
        "libelle": "Céréales pour petit déjeuner",
        "md2023": 1095.2
      },
      "11181": {
        "libelle": "Autres produits à base de céréales n.c.a.",
        "md2023": 679.8
      },
      "11211": {
        "libelle": "Boeuf à rôtir",
        "md2023": 3973.2
      },
      "11212": {
        "libelle": "Boeuf à braiser et bouillir",
        "md2023": 1061.7
      },
      "11213": {
        "libelle": "Boeuf haché",
        "md2023": 1478.5
      },
      "11214": {
        "libelle": "Veau à rôtir",
        "md2023": 770.5
      },
      "11215": {
        "libelle": "Veau à braiser et bouillir",
        "md2023": 339.7
      },
      "11221": {
        "libelle": "Porc",
        "md2023": 2016.3
      },
      "11231": {
        "libelle": "Mouton, agneau et chèvre",
        "md2023": 779.9
      },
      "11241": {
        "libelle": "Poulet",
        "md2023": 3276.5
      },
      "11242": {
        "libelle": "Dinde",
        "md2023": 1177.5
      },
      "11243": {
        "libelle": "Autres volailles",
        "md2023": 665.5
      },
      "11251": {
        "libelle": "Autres viandes",
        "md2023": 350.8
      },
      "11261": {
        "libelle": "Abats comestibles",
        "md2023": 417.1
      },
      "11271": {
        "libelle": "Jambon",
        "md2023": 6104.0
      },
      "11272": {
        "libelle": "Saucisson",
        "md2023": 2646.7
      },
      "11273": {
        "libelle": "Saucisse",
        "md2023": 2150.5
      },
      "11274": {
        "libelle": "Autres préparations de viandes, séchées salées ou fumées",
        "md2023": 1488.8
      },
      "11281": {
        "libelle": "Pâté",
        "md2023": 1157.9
      },
      "11282": {
        "libelle": "Autres préparations charcutières",
        "md2023": 1819.6
      },
      "11283": {
        "libelle": "Plats cuisinés à base de viande",
        "md2023": 2149.3
      },
      "11284": {
        "libelle": "Conserves de viande",
        "md2023": 496.3
      },
      "11311": {
        "libelle": "Poissons frais",
        "md2023": 2863.4
      },
      "11321": {
        "libelle": "Poissons surgelés",
        "md2023": 947.1
      },
      "11331": {
        "libelle": "Fruits de mer frais",
        "md2023": 569.7
      },
      "11341": {
        "libelle": "Fruits de mer surgelés",
        "md2023": 532.8
      },
      "11351": {
        "libelle": "Poissons et fruits de mer séchés, fumés ou salés",
        "md2023": 1099.1
      },
      "11361": {
        "libelle": "Poissons et fruits de mer en conserve",
        "md2023": 1398.9
      },
      "11362": {
        "libelle": "Plats cuisinés à base de poisson ou de fruits de mer",
        "md2023": 698.7
      },
      "11411": {
        "libelle": "Lait entier",
        "md2023": 237.2
      },
      "11421": {
        "libelle": "Lait demi-écrémé ou écrémé",
        "md2023": 2398.8
      },
      "11431": {
        "libelle": "Lait longue conservation, en poudre ou concentré",
        "md2023": 120.6
      },
      "11441": {
        "libelle": "Yaourt",
        "md2023": 3088.3
      },
      "11451": {
        "libelle": "Fromage frais",
        "md2023": 2041.2
      },
      "11452": {
        "libelle": "Fromage à pâte molle et à pâte persillée",
        "md2023": 3140.3
      },
      "11453": {
        "libelle": "Fromage à pâte pressée",
        "md2023": 4964.1
      },
      "11454": {
        "libelle": "Fromage de chèvre",
        "md2023": 966.3
      },
      "11455": {
        "libelle": "Fromage fondu",
        "md2023": 966.3
      },
      "11461": {
        "libelle": "Crème fraîche et autres crèmes",
        "md2023": 1379.4
      },
      "11462": {
        "libelle": "Desserts lactés et autres produits laitiers n.c.a.",
        "md2023": 2587.7
      },
      "11471": {
        "libelle": "Oeufs",
        "md2023": 2346.3
      },
      "11511": {
        "libelle": "Beurre",
        "md2023": 1920.5
      },
      "11521": {
        "libelle": "Margarine et autres graisses végétales",
        "md2023": 667.1
      },
      "11531": {
        "libelle": "Huile d'olive",
        "md2023": 685.5
      },
      "11541": {
        "libelle": "Autres huiles alimentaires",
        "md2023": 815.6
      },
      "11611": {
        "libelle": "Fruits frais",
        "md2023": 9905.3
      },
      "11621": {
        "libelle": "Fruits surgelés",
        "md2023": 55.3
      },
      "11631": {
        "libelle": "Fruits secs et fruits à coque",
        "md2023": 1641.5
      },
      "11641": {
        "libelle": "Fruits en conserve et autres produits à base de fruits n.c.a.",
        "md2023": 331.6
      },
      "11711": {
        "libelle": "Légumes frais, hors pommes de terre et autres tubercules",
        "md2023": 8799.2
      },
      "11721": {
        "libelle": "Légumes surgelés, sauf pommes de terre et autres tubercules",
        "md2023": 347.7
      },
      "11731": {
        "libelle": "Légumes secs et en conserve",
        "md2023": 3136.1
      },
      "11732": {
        "libelle": "Autres plats cuisinés à base de légumes",
        "md2023": 3194.7
      },
      "11741": {
        "libelle": "Pommes de terre fraiches ou de conservation",
        "md2023": 1692.2
      },
      "11742": {
        "libelle": "Pommes de terre transformées (hors chips)",
        "md2023": 808.7
      },
      "11751": {
        "libelle": "Chips",
        "md2023": 1280.4
      },
      "11761": {
        "libelle": "Autres tubercules et produits issus de tubercules",
        "md2023": 157.2
      },
      "11811": {
        "libelle": "Sucre",
        "md2023": 570.2
      },
      "11821": {
        "libelle": "Confitures, compotes et miel",
        "md2023": 2287.0
      },
      "11831": {
        "libelle": "Chocolat en tablettes",
        "md2023": 2669.0
      },
      "11832": {
        "libelle": "Confiseries à base de chocolat",
        "md2023": 2445.3
      },
      "11841": {
        "libelle": "Produits de confiserie (hors chocolat)",
        "md2023": 2237.0
      },
      "11851": {
        "libelle": "Crèmes glacées et sorbets",
        "md2023": 3017.6
      },
      "11861": {
        "libelle": "Succédané de sucre (sucrettes)",
        "md2023": 73.2
      },
      "11911": {
        "libelle": "Sauces et condiments",
        "md2023": 2525.3
      },
      "11921": {
        "libelle": "Sel, épices et herbes culinaires",
        "md2023": 1133.6
      },
      "11931": {
        "libelle": "Aliments pour bébés",
        "md2023": 915.5
      },
      "11941": {
        "libelle": "Plats cuisinés n.c.a.",
        "md2023": 2564.3
      },
      "11991": {
        "libelle": "Produits diététiques",
        "md2023": 450.9
      },
      "11992": {
        "libelle": "Potages préparés",
        "md2023": 420.3
      },
      "11993": {
        "libelle": "Desserts, produits pour pâtisserie et autres produits alimentaires n.c.a.",
        "md2023": 368.9
      },
      "44101": {
        "libelle": "Alimentation en eau",
        "md2023": 4899.9
      },
      "121311": {
        "libelle": "Articles de soins corporels non électriques",
        "md2023": 1727.8
      },
      "121321": {
        "libelle": "Parfums et eaux de toilette",
        "md2023": 1285.9
      },
      "121322": {
        "libelle": "Produits de maquillage et de soin de la peau",
        "md2023": 3857.7
      },
      "121323": {
        "libelle": "Savons, dentifrices et produits de toilette",
        "md2023": 5039.8
      },
      "121324": {
        "libelle": "Shampooings et produits capillaires divers",
        "md2023": 3857.7
      },
      "121325": {
        "libelle": "Articles d'hygiène à base de papier ou de coton",
        "md2023": 5061.2
      }
    },
    "miel2023": 296.8,
    "categoriesAmdt16": [
      {
        "nom": "Nutrition infantile",
        "postes": [
          "11931"
        ],
        "taux": 0.055
      },
      {
        "nom": "Eau potable",
        "postes": [
          "44101"
        ],
        "taux": 0.055
      },
      {
        "nom": "Beurres et huiles",
        "postes": [
          "11511",
          "11531",
          "11541"
        ],
        "taux": 0.055
      },
      {
        "nom": "Laits",
        "postes": [
          "11411",
          "11421",
          "11431"
        ],
        "taux": 0.055
      },
      {
        "nom": "Sucres et miels",
        "postes": [
          "11811",
          "miel"
        ],
        "taux": 0.055
      },
      {
        "nom": "Farines",
        "postes": [
          "11121"
        ],
        "taux": 0.055
      },
      {
        "nom": "Œufs",
        "postes": [
          "11471"
        ],
        "taux": 0.055
      },
      {
        "nom": "Pâtes, pains, riz et pommes de terre",
        "postes": [
          "11161",
          "11131",
          "11111",
          "11741"
        ],
        "taux": 0.055
      },
      {
        "nom": "Fruits et légumes frais",
        "postes": [
          "11611",
          "11711"
        ],
        "taux": 0.055
      },
      {
        "nom": "Viandes et poissons",
        "postes": [
          "11211",
          "11212",
          "11213",
          "11214",
          "11215",
          "11221",
          "11231",
          "11241",
          "11242",
          "11243",
          "11251",
          "11261",
          "11311",
          "11321"
        ],
        "taux": 0.055
      }
    ],
    "hygiene": {
      "postes": [
        "121323",
        "121325"
      ],
      "sourcePart": "inseeIpcPonderations2026",
      "partProtectionsDans121325": 0.3168,
      "tauxProtections": 0.055,
      "taux": 0.2
    },
    "classesHaut": {
      "alimentation": "11",
      "eau": "44101",
      "hygiene": "1213"
    },
    "tauxHautHygiene": 0.2,
    "croissance2023a2025": {
      "source": "inseeConsoFonction2025",
      "alimentation": 1.03857,
      "eau": 1.14153,
      "hygiene": 0.98423
    },
    "consoInsee2023": {
      "source": "inseeConsoFonction2025",
      "alimentationCP011": 169186.9
    },
    "declencheur": {
      "texte": "en cas de forte inflation",
      "source": "programmeRNtvaEssentiels",
      "prevision2027": 0.018,
      "sourcePrevision": "resf2027"
    }
  },
  "revalorisation": {
    "source": "resf2027",
    "prix2026": 1.021,
    "prix2027": 1.018,
    "consommation2025": 1.012,
    "consommation2026": 1.026,
    "consommation2027": 1.028,
    "prix2024": 1.02,
    "prix2025": 1.009,
    "sourcePrix20242025": "inseeIpc2025",
    "prixSource2025": "inseeIpc2025"
  },
  "comportementDividendes": {
    "source": "comiteCapital2",
    "avantPfu2017": 14,
    "apresPfu2018": 23
  },
  "montaigne": {
    "tvaEnergie": {
      "md": 11.3,
      "bas": 9,
      "haut": 13.6,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/baisser-la-tva-de-20-a-55-pour-les-carburants-lelectricite-le-gaz-et-le-fioul-domestique"
    },
    "aahSmicNfp": {
      "md": 7.3,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/porter-lallocation-dautonomie-handicapee-aah-au-niveau-du-smic-de-1600e-net"
    },
    "finFlatTax": {
      "md": 3.2,
      "bas": 3.2,
      "haut": 3.6,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/supprimer-la-flat-tax-et-retablir-lexit-tax/"
    },
    "exitTax": {
      "md": 0.067,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/supprimer-la-flat-tax-et-retablir-lexit-tax/"
    },
    "ir14Tranches": {
      "md": 4.7,
      "url": "https://www.institutmontaigne.org/presidentielle-2022/jean-luc-melenchon/rendre-limpot-sur-le-revenu-plus-progressif-avec-un-bareme-a-14-tranches/"
    },
    "irMoins30": {
      "md": 3.7,
      "carte": 0.7,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/synthese"
    },
    "part2eEnfant": {
      "md": 3.4,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/instituer-une-part-fiscale-complete-des-le-deuxieme-enfant/"
    },
    "afFrancais": {
      "md": 3.8,
      "bas": 2.6,
      "haut": 3.9,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/accorder-les-prestations-familiales-aux-seuls-foyers-dont-au-moins-un-des-parents-est-francais/"
    },
    "acciseElectricite": {
      "md": 8.8,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/synthese"
    },
    "successionsRn": {
      "md": 1,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/synthese"
    },
    "successionsNfp": {
      "md": 9,
      "bas": 7,
      "haut": 11,
      "url": "https://www.institutmontaigne.org/presidentielle-2022/jean-luc-melenchon/augmenter-les-droits-de-succession-sur-les-plus-hauts-patrimoines-et-creer-un-heritage-maximal-de-12-me/"
    },
    "isfClimat": {
      "md": 3.5,
      "url": "https://www.institutmontaigne.org/presidentielle-2022/jean-luc-melenchon/retablir-et-renforcer-lisf-incluant-un-volet-climatique/"
    },
    "superprofits": {
      "md": 15,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/generaliser-la-taxation-des-superprofits-au-niveau-europeen/"
    },
    "ttf": {
      "md": 3.0,
      "page": 9.3,
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/instaurer-une-taxation-renforcee-sur-les-transactions-financieres/"
    },
    "cvaeC3s": {
      "md": 5.1,
      "cumul20242027": 7.3,
      "cvae2027": 0.7,
      "retourIs": 0.2,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/baisse-des-impots-de-production-cvae-et-c3s/"
    },
    "transmissions": {
      "md": 5.3,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/synthese"
    },
    "donationsRn": {
      "md": 1,
      "haut": 1.13,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/defiscaliser-les-donations-familiales-jusqua-100-000-e-tous-les-10-ans/"
    },
    "demiPartVeuves": {
      "md": 0.5,
      "url": "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-rn.pdf"
    },
    "partageValeurHs": {
      "md": 6.3,
      "heuresSup": 1.7,
      "exemptions": 4.57,
      "url": "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf"
    },
    "surcotisation": {
      "md": 2.5,
      "url": "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
      "taux": 0.1,
      "seuilNetMensuel": 5000
    },
    "taxeKilometrique": {
      "md": 1,
      "url": "https://www.institutmontaigne.org/ressources/documents/synthese-legislatives-2024-micro-chiffrages-institut-montaigne-nfp.pdf",
      "importsMontaigneMd": 1024,
      "importsDouane2025Md": 703.6,
      "sourceDouane": "douane2025"
    },
    "tvaEssentiels": {
      "md": 6.75,
      "bas": 4.7,
      "haut": 8.8,
      "mdSynthese": 6.7,
      "url": "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/supprimer-la-tva-sur-les-produits-de-premiere-necessite/"
    }
  },
  "ir14Tranches": {
    "source": "lfiCF748",
    "seuils": [
      0,
      10434,
      15639,
      20856,
      28152,
      32290,
      35415,
      38836,
      44849,
      62579,
      104291,
      146015,
      261173,
      400000
    ],
    "taux": [
      0,
      0.05,
      0.1,
      0.15,
      0.2,
      0.25,
      0.275,
      0.325,
      0.4,
      0.45,
      0.5,
      0.55,
      0.65,
      0.7
    ]
  },
  "moinsDe30": {
    "source": "erfs2023",
    "annee": 2023,
    "menages": 29769000,
    "tranches": [
      {
        "partMenages": 0.008,
        "revenuDeclare": 4400
      },
      {
        "partMenages": 0.006,
        "revenuDeclare": 11620
      },
      {
        "partMenages": 0.006999999999999999,
        "revenuDeclare": 16420
      },
      {
        "partMenages": 0.008,
        "revenuDeclare": 20200
      },
      {
        "partMenages": 0.008,
        "revenuDeclare": 22560
      },
      {
        "partMenages": 0.009000000000000001,
        "revenuDeclare": 25990
      },
      {
        "partMenages": 0.008,
        "revenuDeclare": 37000
      },
      {
        "partMenages": 0.008,
        "revenuDeclare": 43640
      },
      {
        "partMenages": 0.008,
        "revenuDeclare": 48500
      },
      {
        "partMenages": 0.004,
        "revenuDeclare": 63330
      },
      {
        "partMenages": 0.004,
        "revenuDeclare": 81820
      }
    ]
  },
  "quotientFamilial": {
    "source": "igf2021",
    "annee": 2018,
    "cellules": [
      {
        "enfants": 2,
        "foyers": 2736021,
        "coutMEuros": 5411
      },
      {
        "enfants": 3,
        "foyers": 793930,
        "coutMEuros": 2607
      },
      {
        "enfants": 4,
        "foyers": 138642,
        "coutMEuros": 533
      },
      {
        "enfants": 5,
        "foyers": 37647,
        "coutMEuros": 162
      }
    ]
  },
  "allocationsFamiliales": {
    "source": "cnafDcf2024, cnafAfSitfam, rp2023Familles, inseeNaissances2025",
    "depenses2024": 13659317459,
    "montantsMensuels": [
      {
        "couple": true,
        "enfants": 1,
        "euros": 5574558
      },
      {
        "couple": true,
        "enfants": 2,
        "euros": 345923820
      },
      {
        "couple": true,
        "enfants": 3,
        "euros": 478257537
      },
      {
        "couple": false,
        "enfants": 1,
        "euros": 4010031
      },
      {
        "couple": false,
        "enfants": 2,
        "euros": 116478834
      },
      {
        "couple": false,
        "enfants": 3,
        "euros": 162316029
      }
    ],
    "partEtrangere": {
      "1": 0.09141830829122925,
      "2": 0.0917245664230847,
      "3": 0.18428714835268006
    },
    "naissances": {
      "deuxParentsEtrangers": 87936,
      "unParentFrancais": 94547
    }
  },
  "elasticiteRevenuImposable": {
    "source": "inseeES467",
    "ensemble": 0.02,
    "groupes": [
      {
        "de": 10,
        "a": 60,
        "valeur": 0.01
      },
      {
        "de": 60,
        "a": 90,
        "valeur": 0.0
      },
      {
        "de": 90,
        "a": 100,
        "valeur": 0.31
      }
    ],
    "alternativeP90": 0.5
  },
  "acciseElectricite": {
    "source": "vm2026, dgddiAccise2026, creObservatoireConso, lfiCF1312",
    "rendement2026": 5346000000.0,
    "segments": [
      {
        "nom": "ménages et assimilés",
        "twh": 180,
        "tauxEnVigueur": 30.62,
        "tauxNfp": 1.0
      },
      {
        "nom": "entreprises et assimilées",
        "twh": 222,
        "tauxEnVigueur": 26.35,
        "tauxNfp": 0.5
      }
    ]
  },
  "successions": {
    "source": "ccSuccessions2024, caeFocus77, vm2026",
    "transmisEnfants2018": 88400000000.0,
    "droitsEnfants2018": 7100000000.0,
    "droitsTotal2018": 13400000000.0,
    "successions2024": 16000000000.0,
    "droitsMoyensHeritier": 6835,
    "partImposes": 0.24,
    "abattement": 100000,
    "queue": 0.001,
    "quantilesCae": {
      "source": "caeFocus77",
      "dmtg2010": {
        "seuil": 1243896,
        "moyenneAuDela": 4010991
      },
      "heritiersIsf2017": {
        "seuil": 1267692,
        "moyenneAuDela": 3087108
      }
    },
    "baremeActuel": [
      [
        8072,
        0.05
      ],
      [
        12109,
        0.1
      ],
      [
        15932,
        0.15
      ],
      [
        552324,
        0.2
      ],
      [
        902838,
        0.3
      ],
      [
        1805677,
        0.4
      ],
      [
        null,
        0.45
      ]
    ],
    "rn": {
      "source": "rnI3389",
      "abattement": 120000
    },
    "nfp": {
      "source": "lfiI2677",
      "abattement": 120000,
      "bareme": [
        [
          80000,
          0.025
        ],
        [
          126200,
          0.065
        ],
        [
          180000,
          0.09
        ],
        [
          228700,
          0.24
        ],
        [
          329000,
          0.3
        ],
        [
          429600,
          0.362
        ],
        [
          674800,
          0.4
        ],
        [
          902838,
          0.47
        ],
        [
          1266000,
          0.54
        ],
        [
          1630000,
          0.62
        ],
        [
          2340000,
          0.69
        ],
        [
          2925000,
          0.76
        ],
        [
          4095000,
          0.8
        ],
        [
          5265000,
          0.85
        ],
        [
          10530000,
          0.9
        ],
        [
          12000000,
          0.95
        ],
        [
          null,
          1.0
        ]
      ],
      "gagnantsSousExpose": 550000
    }
  },
  "isf": {
    "source": "dgfipIsf2017, ccIfi2024, dgfipIfi2025, vm2026, lfiI1933, fsCapital2023",
    "tranches2017": [
      {
        "redevables": 257760,
        "patrimoineMoyen": 1816319
      },
      {
        "redevables": 71490,
        "patrimoineMoyen": 3443404
      },
      {
        "redevables": 19993,
        "patrimoineMoyen": 6644510
      },
      {
        "redevables": 7080,
        "patrimoineMoyen": 24042156,
        "seuil": 10000000
      }
    ],
    "bareme2017": [
      [
        800000,
        0.0
      ],
      [
        1300000,
        0.005
      ],
      [
        2570000,
        0.007
      ],
      [
        5000000,
        0.01
      ],
      [
        10000000,
        0.0125
      ],
      [
        null,
        0.015
      ]
    ],
    "brut2017": 6400000000.0,
    "net2017": 4200000000.0,
    "seuil": 1300000,
    "bareme": [
      [
        800000,
        0.0
      ],
      [
        1300000,
        0.005
      ],
      [
        2000000,
        0.007
      ],
      [
        3000000,
        0.01
      ],
      [
        5000000,
        0.015
      ],
      [
        10000000,
        0.02
      ],
      [
        100000000,
        0.03
      ],
      [
        1000000000,
        0.04
      ],
      [
        null,
        0.05
      ]
    ],
    "croissanceBaseHaut": 1.459,
    "ifi2025": 2965000000.0,
    "departsNetsParAn": 580,
    "anneesDeparts": 2
  },
  "superprofits": {
    "source": "dgfipIs2025",
    "resultatGE2025": 59440000000.0,
    "resultatGE2020": 22300000000.0,
    "variation2019a2020": -0.6512
  },
  "cvae": {
    "source": "plf2027EtatA, vm2026t1Cvae, an292Cvae, rnI817",
    "rendement2025": 4069000000.0,
    "rendement2027": 4110000000.0,
    "trajectoireRn2027": 0.0,
    "evaluationPlf2023": {
      "brut": 8900000000.0,
      "netIs": 7200000000.0
    },
    "tauxIs": 0.25
  },
  "dutreil": {
    "source": "pap2027Economie, ccDutreil2025, rnI867",
    "depenseFiscale2027": 3800000000.0,
    "cour": {
      "2023": {
        "depenseFiscale": 3300000000.0,
        "droits": 1000000000.0
      },
      "2024": {
        "depenseFiscale": 5500000000.0,
        "droits": 1600000000.0
      }
    },
    "exonerationActuelle": 0.75
  },
  "demiPartVeuves": {
    "casTypePension": 40000,
    "source": "pap2027Solidarite, senat99Plf2009, inseeSlPers3, inseePortraitSocial2013, rnI2563",
    "beneficiaires2027": 1352028,
    "cout2027": 772000000.0,
    "anciensCombattants": 782965,
    "avant2009": {
      "menages2007": 4300000.0,
      "cout2009": 1700000000.0
    },
    "veufsHorsCouple2022": 3691200,
    "sansEnfant": {
      "bas": 0.1,
      "haut": 0.14
    }
  },
  "donationsRn": {
    "source": "plf2027EtatA, rnCF41",
    "droitsDonation2027": 5009335142
  },
  "partageValeur": {
    "source": "plfss2027a4, nfpN2625, nfpN106",
    "netes": {
      "2026": {
        "participation": 1300000000.0,
        "interessement": 1800000000.0,
        "pee": 600000000.0,
        "perco": 200000000.0
      },
      "2027": {
        "participation": 1300000000.0,
        "interessement": 1900000000.0,
        "pee": 600000000.0,
        "perco": 200000000.0
      }
    },
    "brutes2027": {
      "participation": 1800000000.0,
      "interessement": 2400000000.0,
      "pee": 600000000.0,
      "perco": 200000000.0
    },
    "assiettes2027": {
      "participation": 11900000000.0,
      "interessement": 12500000000.0,
      "pee": 2500000000.0,
      "perco": 1000000000.0
    }
  },
  "heuresSup": {
    "source": "plfss2027a4",
    "2026": {
      "salariale": 2306000000.0,
      "patronale": 872000000.0
    },
    "2027": {
      "salariale": 2456000000.0,
      "patronale": 959000000.0
    }
  },
  "dividendesCotisations": {
    "source": "dgfip2042, nfpN2625, comiteCapital2",
    "pssMensuel2025": 3925.0
  },
  "surcotisation": {
    "source": "socN91, inseeIp2132, inseeBts2023, ccss2026",
    "tauxEmployeur": 0.0178,
    "tauxSalarie": 0.016,
    "plafonds": 4,
    "pss2025": 47100,
    "pss2027": 48900,
    "p95": 5730,
    "p99": 10552,
    "d9": 4441,
    "eqtp2023": 17553169,
    "netSurBrutCadres": {
      "brut": 6342,
      "net": 4711
    }
  },
  "csgProgressive": {
    "source": "nfpN103, ccss2026, inseeBtsSalaries2023",
    "casTypeBrut": 30000,
    "bareme": [
      [
        4907,
        0.0
      ],
      [
        13324,
        0.038
      ],
      [
        19287,
        0.055
      ],
      [
        29817,
        0.075
      ],
      [
        59817,
        0.092
      ],
      [
        79817,
        0.112
      ],
      [
        null,
        0.132
      ]
    ],
    "tauxActivite": 0.092,
    "abattementActivite": 0.0175,
    "tauxRemplacement": 0.083,
    "rendement2027": {
      "activite": 111880000000.0,
      "remplacement": 30555000000.0,
      "capital": 19171000000.0,
      "total": 162329000000.0
    },
    "salaries2023": {
      "bornesNet": [
        0,
        200,
        500,
        1000,
        1500,
        2000,
        3000,
        4000,
        6000,
        8000,
        10000,
        12000,
        14000,
        16000,
        18000,
        20000,
        22000,
        24000,
        26000,
        28000,
        30000,
        35000,
        40000,
        50000
      ],
      "effectifs": [
        31416,
        38772,
        96708,
        280644,
        449976,
        826980,
        766596,
        1303128,
        1181916,
        1206852,
        1202616,
        1170828,
        1198332,
        1512120,
        1775520,
        1974180,
        1962720,
        1790376,
        1557996,
        1343964,
        2541516,
        1649700,
        1770228,
        2054928
      ]
    },
    "csgSalaries": {
      "2024": {
        "prive": 72183000000,
        "public": 19833000000
      },
      "croissance2024": {
        "prive": 0.038,
        "public": 0.044
      },
      "2027": {
        "prive": 76602000000,
        "public": 20669000000
      }
    }
  },
  "medecinsCumul": {
    "source": "carmfCumul2026",
    "nombre": 15322,
    "retraiteMoyenne": 43140,
    "sourceBnc": "an476",
    "bncMoyen": 64000,
    "age": 70,
    "nombreJuillet2025": 15060,
    "nombreJanvier2025": 14285,
    "sourceJanvier2025": "carmfCumul2025",
    "infirmiers2023": 683
  },
  "partis": {
    "source": "lfiAvc2026Economie, lfiAvc2026Secu, psProjet2026, ppl3252, ecoProg2026, ecoI54, ecoICF178, renAttalStabilite, modem2027, senat156Plf2027, inseeIp2117, cbRn2027, rnI662, rnI635, rnI672, rnI1475, rnI661, rnCF16, rnPpl1626, inseeHvp2024, carmfCumul2024, inseeEri2025, inseeIpc2023",
    "lfi": {
      "successionsAbattement": 150000,
      "aahCible": 1700,
      "successionsBareme": [
        [
          8072,
          0.05
        ],
        [
          12109,
          0.1
        ],
        [
          15932,
          0.15
        ],
        [
          552324,
          0.2
        ],
        [
          902838,
          0.3
        ],
        [
          1805677,
          0.4
        ],
        [
          12000000,
          0.45
        ],
        [
          null,
          1.0
        ]
      ]
    },
    "ps": {
      "successionsAbattement": 200000,
      "successionsAbattementPpl3252": 500000,
      "successionsBareme": [
        [
          250000,
          0.3
        ],
        [
          500000,
          0.4
        ],
        [
          750000,
          0.45
        ],
        [
          null,
          0.5
        ]
      ],
      "csgBandes": [
        [
          8196,
          0.0025
        ],
        [
          14004,
          0.004
        ],
        [
          18000,
          0.0055
        ],
        [
          21000,
          0.007
        ],
        [
          23004,
          0.0085
        ],
        [
          24996,
          0.01
        ],
        [
          26496,
          0.02
        ],
        [
          27996,
          0.0425
        ],
        [
          29256,
          0.065
        ],
        [
          32004,
          0.0875
        ],
        [
          50004,
          0.092
        ],
        [
          null,
          0.102
        ]
      ],
      "csgDemiPart": 2971,
      "seuilPauvrete2024": 1337,
      "seuilPauvreteTaux": 0.6
    },
    "ecologistes": {
      "successionsBareme": [
        [
          8072,
          0.05
        ],
        [
          12109,
          0.1
        ],
        [
          15932,
          0.15
        ],
        [
          552324,
          0.2
        ],
        [
          902838,
          0.3
        ],
        [
          1805677,
          0.4
        ],
        [
          4000000,
          0.45
        ],
        [
          13000000,
          0.55
        ],
        [
          null,
          0.65
        ]
      ],
      "isfBareme": [
        [
          10000000,
          0.005
        ],
        [
          50000000,
          0.015
        ],
        [
          100000000,
          0.02
        ],
        [
          1000000000,
          0.025
        ],
        [
          null,
          0.035
        ]
      ],
      "irTranche": {
        "seuil": 250000,
        "taux": 0.6
      },
      "aahHausse": 250,
      "cotisationPoint": 0.01,
      "csgPoint": 0.01
    },
    "modem": {
      "indexationIr2027": 0.021,
      "coutIndexationGouvernement2027": 4200000000,
      "tvaTauxReduit": {
        "avant": 0.055,
        "apres": 0.021,
        "extrait": "En parallèle, abaisser les taux réduits de TVA de 5,5% à 2,1%."
      }
    },
    "lignes": [
      {
        "cle": "LFI:avc2026-economie-ch2:ir14Tranches",
        "poste": "Impôt sur le revenu à 14 tranches",
        "mesure": "ir14Tranches",
        "rang": 2,
        "source": "lfi1433"
      },
      {
        "cle": "LFI:avc2026-economie-ch2:isf",
        "poste": "ISF rétabli avec volet climatique",
        "mesure": "isfClimat",
        "rang": 2,
        "source": "lfiI1069"
      },
      {
        "cle": "LFI:avc2026-economie-ch2:flatTax",
        "poste": "Fin de la flat tax",
        "mesure": "finFlatTax",
        "rang": 1,
        "source": "lfiAvc2026Economie"
      },
      {
        "cle": "LFI:avc2026-economie-ch2:successions",
        "poste": "Droits de succession, abattement de 150 000 € et 100 % au-delà de 12 M€",
        "mesure": "lfiSuccessions",
        "rang": 2,
        "source": "lfiI1085"
      },
      {
        "cle": "LFI:avc2026-secu-ch1:aah",
        "poste": "AAH au Smic de 1 700 € net",
        "mesure": "lfiAah",
        "rang": 1,
        "source": "lfiAvc2026Secu"
      },
      {
        "cle": "LFI:avc2026-economie-ch2:cvae",
        "hors": "aucun texte du parti ne donne l'assiette ni le taux du nouvel impôt"
      },
      {
        "cle": "LFI:avc2026-secu-ch1:cotisationUniverselle",
        "hors": "aucun texte du parti ne donne le barème"
      },
      {
        "cle": "LFI:avc2026-economie-ch2:quotientConjugal",
        "hors": "aucun modèle de 749 ne chiffre la fin du quotient conjugal"
      },
      {
        "cle": "PS:psProjet2026:flatTax",
        "poste": "Fin de la flat tax",
        "mesure": "finFlatTax",
        "rang": 1,
        "source": "psProjet2026"
      },
      {
        "cle": "PS:psProjet2026:successions",
        "poste": "Droits de succession de 30 % à 50 %, abattement de 200 000 € sur la vie",
        "mesure": "psSuccessions",
        "rang": 2,
        "source": "ppl3252"
      },
      {
        "cle": "PS:psProjet2026:csg",
        "poste": "CSG sur les revenus d'activité par tranche de revenu fiscal",
        "mesure": "psCsgRfr",
        "rang": 2,
        "source": "ppl3252"
      },
      {
        "cle": "PS:psProjet2026:aah",
        "poste": "AAH au seuil de pauvreté",
        "mesure": "psAah",
        "rang": 1,
        "source": "psProjet2026"
      },
      {
        "cle": "PS:psProjet2026:fusionIrCsg",
        "hors": "aucun texte du parti ne donne les seuils ni les taux de l'impôt fusionné"
      },
      {
        "cle": "Écologistes:ecoProg2026:cotisationPss",
        "poste": "Cotisation retraite déplafonnée d'un point de plus au-delà du plafond",
        "mesure": "ecologistesCotisationPss",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:epargneSalariale",
        "poste": "Cotisations sur l'intéressement, la participation et l'épargne salariale",
        "mesure": "partageValeur",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:heuresSup",
        "poste": "Fin de l'exonération des heures supplémentaires",
        "mesure": "heuresSup",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:isf",
        "poste": "ISF climatique, fractions socle et chapeau",
        "mesure": "ecologistesIsf",
        "rang": 2,
        "source": "ecoI54"
      },
      {
        "cle": "Écologistes:ecoProg2026:successions",
        "poste": "Droits de succession, tranches à 55 % et 65 %",
        "mesure": "ecologistesSuccessions",
        "rang": 2,
        "source": "ecoICF178"
      },
      {
        "cle": "Écologistes:ecoProg2026:ir60",
        "poste": "Tranche d'impôt sur le revenu à 60 % au-delà de 250 000 €",
        "mesure": "ecologistesIr60",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:cvae",
        "poste": "CVAE rétablie",
        "mesure": "ecologistesCvae",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:csgPoint",
        "poste": "CSG d'un point de plus",
        "mesure": "ecologistesCsgPoint",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:aah",
        "poste": "AAH de 250 € de plus par mois",
        "mesure": "ecologistesAah",
        "rang": 1,
        "source": "ecoProg2026"
      },
      {
        "cle": "Écologistes:ecoProg2026:irTranchesBasses",
        "hors": "aucun texte du parti ne donne les seuils ni les taux"
      },
      {
        "cle": "Écologistes:ecoProg2026:csgProgressive",
        "hors": "le seul barème du parti (n° 158) porte sur les revenus du capital, que le modèle ne mesure pas par cellule de revenu"
      },
      {
        "cle": "Renaissance:attalMesure-loi-de-stabilite-fiscale:cvae",
        "poste": "Fin de la CVAE",
        "mesure": "cvae",
        "rang": 1,
        "source": "renAttalStabilite"
      },
      {
        "cle": "MoDem:modem2027:irGel",
        "poste": "Barème de l'impôt sur le revenu non revalorisé en 2027",
        "mesure": "modemIrGel",
        "rang": 1,
        "source": "modem2027"
      },
      {
        "cle": "MoDem:modem2027:tvaTauxReduit",
        "poste": "Taux réduit de TVA de 5,5 % à 2,1 % sur l'alimentation, l'eau et les protections hygiéniques",
        "mesure": "modemTvaTauxReduit",
        "rang": 1,
        "source": "modem2027"
      },
      {
        "cle": "MoDem:modem2027:tvaTauxReduitAutres",
        "hors": "le reste de l'assiette à 5,5 % (livres, billets de cinéma, travaux de rénovation énergétique, logement social, cantines, équipements pour personnes handicapées, réseaux de chaleur) n'est mesuré par aucune donnée du modèle"
      },
      {
        "cle": "RN:cbRn2027:part2eEnfant",
        "poste": "Part fiscale pleine dès le 2e enfant",
        "mesure": "part2eEnfant",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:demiPartVeuves",
        "poste": "Demi-part des veuves et veufs généralisée",
        "mesure": "demiPartVeuves",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:afFrancais",
        "poste": "Allocations familiales réservées aux foyers dont un parent est français",
        "mesure": "afFrancais",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:cvae",
        "poste": "Suppression de la CVAE au 1er janvier 2027",
        "mesure": "cvae",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:dutreil",
        "poste": "Pacte Dutreil exonéré à 100 %",
        "mesure": "dutreil",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:tvaEnergie",
        "poste": "TVA à 5,5 % sur le gaz, l'électricité, les carburants et le fioul",
        "mesure": "tvaEnergie",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:tvaEssentiels",
        "poste": "TVA à 0 % sur 100 produits de première nécessité",
        "mesure": "rnTvaEssentiels",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:irMoins30",
        "poste": "Jeunes actifs de moins de 30 ans exonérés d'impôt sur le revenu jusqu'à 4 Smic",
        "mesure": "rnIrMoins30",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:aah",
        "poste": "AAH au-dessus du seuil de pauvreté",
        "mesure": "psAah",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:successionsImmobilier",
        "poste": "Successions : immobilier exonéré jusqu'à 300 000 €",
        "mesure": "rnSuccessionsImmobilier",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:soignantsCumul",
        "poste": "Médecins généralistes et infirmiers en cumul emploi-retraite exonérés d'impôt sur le revenu",
        "mesure": "rnSoignantsCumul",
        "rang": 1,
        "source": "cbRn2027"
      },
      {
        "cle": "RN:cbRn2027:donations",
        "hors": "aucun modèle ne chiffre les donations ; l'abattement de 100 000 € tous les 10 ans des grands-parents n'est pas chiffré"
      },
      {
        "cle": "RN:cbRn2027:tvaBois",
        "hors": "aucune donnée du modèle ne mesure l'assiette de la TVA sur le bois de chauffage"
      }
    ],
    "montaigne": {
      "verifie": "29 novembre 2026",
      "source": "septquatreneuf-0e, MONTAIGNE-2027.md : aucune publication 2027 de l'Institut Montaigne ne chiffre une mesure de ces partis"
    },
    "rn": {
      "successionsImmobilier": {
        "exoneration": 300000,
        "heritiersParSuccession": 2,
        "source": "rnCF16",
        "extrait": "300 000 € de biens immobiliers soient retirés de l’assiette des droits, en plus de l’abattement de 100 000 € dont bénéficie chaque enfant.",
        "partImmobilier": {
          "source": "inseeHvp2024",
          "colonnes": [
            "patrimoine brut moyen",
            "résidence principale %",
            "autres actifs immobiliers %"
          ],
          "bandes": [
            [
              2700,
              0,
              0
            ],
            [
              10500,
              0,
              0.6
            ],
            [
              26600,
              0.9,
              0.9
            ],
            [
              69100,
              20.8,
              5.8
            ],
            [
              160900,
              60.2,
              6.8
            ],
            [
              243500,
              69,
              5.9
            ],
            [
              327800,
              68.7,
              6.3
            ],
            [
              447200,
              62.1,
              10.4
            ],
            [
              664100,
              52.4,
              16.9
            ],
            [
              1029400,
              46.1,
              22.4
            ],
            [
              1763700,
              33.8,
              24
            ],
            [
              5745200,
              16.8,
              17.3
            ]
          ]
        }
      },
      "irMoins30": {
        "plafondSmic": 4,
        "source": "cbRn2027",
        "extrait": "Exonérer d'IR tous les jeunes actifs jusqu'à 30 ans jusqu'à 4 SMIC"
      },
      "soignantsCumul": {
        "source": "rnI661",
        "generalistes": 6695,
        "sourceGeneralistes": "carmfCumul2026",
        "bncGeneralistes2022": 64780,
        "bncMedecins2022": 69182,
        "sourceBnc2022": "carmfCumul2024",
        "infirmiers": 683,
        "sourceInfirmiers": "an476",
        "revenuMensuelInfirmiers2022": 4120,
        "sourceRevenuInfirmiers": "inseeEri2025",
        "prix2023": 1.049,
        "sourcePrix2023": "inseeIpc2023"
      },
      "tvaEssentiels": {
        "source": "rnPpl1626",
        "liste": "rnAmdt16"
      }
    }
  }
};
