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
      "bas": 1.62,
      "central": 4.05,
      "haut": 6.48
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
  "revalorisation": {
    "source": "resf2027",
    "prix2026": 1.021,
    "prix2027": 1.018,
    "consommation2025": 1.012,
    "consommation2026": 1.026,
    "consommation2027": 1.028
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
  }
};
