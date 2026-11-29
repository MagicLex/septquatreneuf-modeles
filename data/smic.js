// Généré par openfisca/smic.py depuis data/smic-entrees.json. Ne pas éditer à la main.
export const SMIC = {
  "openfiscaFrance": "177.1.4",
  "mois": "2026-09",
  "heuresTempsPlein": 151.67,
  "smicHoraire": 12.31,
  "smicNet": 1477.95,
  "scenarios": {
    "NFP:programme2024": {
      "cible": {
        "net": 1600
      },
      "effet": null,
      "source": "programmeNFP",
      "moisEnVigueur2027": 12,
      "smicHoraireCible": 13.3264,
      "smicNetCible": 1600.0,
      "haussePoint": {
        "valeur": 0.1,
        "source": "programmeNFP"
      },
      "grille": {
        "seul": {
          "nom": "Personne seule",
          "loyer": 290.34,
          "cas": [
            {
              "quotite": 0.5,
              "avant": {
                "salaireNet": 738.98,
                "primeActivite": 344.72,
                "rsa": 0.0,
                "aideLogement": 209.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1292.7
              },
              "apres": {
                "salaireNet": 800.0,
                "primeActivite": 320.22,
                "rsa": 0.0,
                "aideLogement": 187.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1307.22
              }
            },
            {
              "quotite": 0.55,
              "avant": {
                "salaireNet": 812.88,
                "primeActivite": 333.33,
                "rsa": 0.0,
                "aideLogement": 184.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1330.21
              },
              "apres": {
                "salaireNet": 879.98,
                "primeActivite": 306.39,
                "rsa": 0.0,
                "aideLogement": 159.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1345.37
              }
            },
            {
              "quotite": 0.6,
              "avant": {
                "salaireNet": 886.77,
                "primeActivite": 321.95,
                "rsa": 0.0,
                "aideLogement": 156.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1364.72
              },
              "apres": {
                "salaireNet": 959.99,
                "primeActivite": 292.55,
                "rsa": 0.0,
                "aideLogement": 131.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1383.55
              }
            },
            {
              "quotite": 0.65,
              "avant": {
                "salaireNet": 960.67,
                "primeActivite": 310.57,
                "rsa": 0.0,
                "aideLogement": 131.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1402.24
              },
              "apres": {
                "salaireNet": 1039.99,
                "primeActivite": 278.72,
                "rsa": 0.0,
                "aideLogement": 103.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1421.71
              }
            },
            {
              "quotite": 0.7,
              "avant": {
                "salaireNet": 1034.57,
                "primeActivite": 299.18,
                "rsa": 0.0,
                "aideLogement": 106.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1439.75
              },
              "apres": {
                "salaireNet": 1119.99,
                "primeActivite": 264.88,
                "rsa": 0.0,
                "aideLogement": 75.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1459.88
              }
            },
            {
              "quotite": 0.75,
              "avant": {
                "salaireNet": 1108.47,
                "primeActivite": 287.79,
                "rsa": 0.0,
                "aideLogement": 78.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1474.27
              },
              "apres": {
                "salaireNet": 1199.99,
                "primeActivite": 251.05,
                "rsa": 0.0,
                "aideLogement": 47.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1498.04
              }
            },
            {
              "quotite": 0.8,
              "avant": {
                "salaireNet": 1182.37,
                "primeActivite": 276.41,
                "rsa": 0.0,
                "aideLogement": 53.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1511.78
              },
              "apres": {
                "salaireNet": 1279.99,
                "primeActivite": 237.21,
                "rsa": 0.0,
                "aideLogement": 18.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1535.2
              }
            },
            {
              "quotite": 0.85,
              "avant": {
                "salaireNet": 1256.26,
                "primeActivite": 265.03,
                "rsa": 0.0,
                "aideLogement": 28.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1549.29
              },
              "apres": {
                "salaireNet": 1359.99,
                "primeActivite": 223.38,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1583.37
              }
            },
            {
              "quotite": 0.9,
              "avant": {
                "salaireNet": 1330.17,
                "primeActivite": 253.64,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1583.81
              },
              "apres": {
                "salaireNet": 1439.99,
                "primeActivite": 209.54,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1649.53
              }
            },
            {
              "quotite": 0.95,
              "avant": {
                "salaireNet": 1404.07,
                "primeActivite": 242.25,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1646.32
              },
              "apres": {
                "salaireNet": 1520.0,
                "primeActivite": 195.71,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1715.71
              }
            },
            {
              "quotite": 1,
              "avant": {
                "salaireNet": 1477.95,
                "primeActivite": 230.87,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": -0.0,
                "revenuDisponible": 1708.82
              },
              "apres": {
                "salaireNet": 1600.0,
                "primeActivite": 181.87,
                "rsa": 0.0,
                "aideLogement": 0.0,
                "prestationsFamiliales": 0.0,
                "impotRevenu": 9.17,
                "revenuDisponible": 1772.7
              }
            }
          ]
        },
        "parentIsole": {
          "nom": "Parent seul, un enfant de 6 ans",
          "loyer": 399.89,
          "cas": [
            {
              "quotite": 0.5,
              "avant": {
                "salaireNet": 738.98,
                "primeActivite": 445.42,
                "rsa": 0.0,
                "aideLogement": 426.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 1846.35
              },
              "apres": {
                "salaireNet": 800.0,
                "primeActivite": 481.94,
                "rsa": 0.0,
                "aideLogement": 425.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 1942.9
              }
            },
            {
              "quotite": 0.55,
              "avant": {
                "salaireNet": 812.88,
                "primeActivite": 507.93,
                "rsa": 0.0,
                "aideLogement": 422.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 1978.76
              },
              "apres": {
                "salaireNet": 879.98,
                "primeActivite": 517.94,
                "rsa": 0.0,
                "aideLogement": 398.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2031.87
              }
            },
            {
              "quotite": 0.6,
              "avant": {
                "salaireNet": 886.77,
                "primeActivite": 533.5,
                "rsa": 0.0,
                "aideLogement": 395.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2051.23
              },
              "apres": {
                "salaireNet": 959.99,
                "primeActivite": 504.11,
                "rsa": 0.0,
                "aideLogement": 371.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2071.05
              }
            },
            {
              "quotite": 0.65,
              "avant": {
                "salaireNet": 960.67,
                "primeActivite": 522.12,
                "rsa": 0.0,
                "aideLogement": 371.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2089.74
              },
              "apres": {
                "salaireNet": 1039.99,
                "primeActivite": 490.27,
                "rsa": 0.0,
                "aideLogement": 344.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2110.21
              }
            },
            {
              "quotite": 0.7,
              "avant": {
                "salaireNet": 1034.57,
                "primeActivite": 510.73,
                "rsa": 0.0,
                "aideLogement": 347.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2128.25
              },
              "apres": {
                "salaireNet": 1119.99,
                "primeActivite": 476.44,
                "rsa": 0.0,
                "aideLogement": 317.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2149.38
              }
            },
            {
              "quotite": 0.75,
              "avant": {
                "salaireNet": 1108.47,
                "primeActivite": 499.35,
                "rsa": 0.0,
                "aideLogement": 320.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2163.77
              },
              "apres": {
                "salaireNet": 1199.99,
                "primeActivite": 462.6,
                "rsa": 0.0,
                "aideLogement": 290.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2188.54
              }
            },
            {
              "quotite": 0.8,
              "avant": {
                "salaireNet": 1182.37,
                "primeActivite": 487.96,
                "rsa": 0.0,
                "aideLogement": 296.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2202.28
              },
              "apres": {
                "salaireNet": 1279.99,
                "primeActivite": 448.77,
                "rsa": 0.0,
                "aideLogement": 263.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2227.71
              }
            },
            {
              "quotite": 0.85,
              "avant": {
                "salaireNet": 1256.26,
                "primeActivite": 476.58,
                "rsa": 0.0,
                "aideLogement": 272.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2240.79
              },
              "apres": {
                "salaireNet": 1359.99,
                "primeActivite": 434.93,
                "rsa": 0.0,
                "aideLogement": 236.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2266.87
              }
            },
            {
              "quotite": 0.9,
              "avant": {
                "salaireNet": 1330.17,
                "primeActivite": 465.19,
                "rsa": 0.0,
                "aideLogement": 248.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2279.31
              },
              "apres": {
                "salaireNet": 1439.99,
                "primeActivite": 421.1,
                "rsa": 0.0,
                "aideLogement": 209.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2306.04
              }
            },
            {
              "quotite": 0.95,
              "avant": {
                "salaireNet": 1404.07,
                "primeActivite": 453.81,
                "rsa": 0.0,
                "aideLogement": 221.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2314.82
              },
              "apres": {
                "salaireNet": 1520.0,
                "primeActivite": 407.26,
                "rsa": 0.0,
                "aideLogement": 183.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2346.21
              }
            },
            {
              "quotite": 1,
              "avant": {
                "salaireNet": 1477.95,
                "primeActivite": 442.43,
                "rsa": 0.0,
                "aideLogement": 197.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2353.33
              },
              "apres": {
                "salaireNet": 1600.0,
                "primeActivite": 393.43,
                "rsa": 0.0,
                "aideLogement": 156.0,
                "prestationsFamiliales": 235.95,
                "impotRevenu": -0.0,
                "revenuDisponible": 2385.37
              }
            }
          ]
        },
        "couple": {
          "nom": "Couple, un seul salaire, deux enfants de 6 et 10 ans",
          "loyer": 458.1,
          "cas": [
            {
              "quotite": 0.5,
              "avant": {
                "salaireNet": 738.98,
                "primeActivite": 445.42,
                "rsa": 283.01,
                "aideLogement": 492.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2182.5
              },
              "apres": {
                "salaireNet": 800.0,
                "primeActivite": 481.94,
                "rsa": 221.98,
                "aideLogement": 492.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2219.02
              }
            },
            {
              "quotite": 0.55,
              "avant": {
                "salaireNet": 812.88,
                "primeActivite": 507.93,
                "rsa": 209.11,
                "aideLogement": 492.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2245.01
              },
              "apres": {
                "salaireNet": 879.98,
                "primeActivite": 548.09,
                "rsa": 142.0,
                "aideLogement": 472.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2265.17
              }
            },
            {
              "quotite": 0.6,
              "avant": {
                "salaireNet": 886.77,
                "primeActivite": 570.44,
                "rsa": 135.21,
                "aideLogement": 469.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2284.52
              },
              "apres": {
                "salaireNet": 959.99,
                "primeActivite": 614.27,
                "rsa": 61.99,
                "aideLogement": 448.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2307.34
              }
            },
            {
              "quotite": 0.65,
              "avant": {
                "salaireNet": 960.67,
                "primeActivite": 632.96,
                "rsa": 61.32,
                "aideLogement": 448.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2326.03
              },
              "apres": {
                "salaireNet": 1039.99,
                "primeActivite": 680.43,
                "rsa": 0.0,
                "aideLogement": 424.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2367.51
              }
            },
            {
              "quotite": 0.7,
              "avant": {
                "salaireNet": 1034.57,
                "primeActivite": 695.47,
                "rsa": 0.0,
                "aideLogement": 426.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2379.12
              },
              "apres": {
                "salaireNet": 1119.99,
                "primeActivite": 746.6,
                "rsa": 0.0,
                "aideLogement": 400.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2489.67
              }
            },
            {
              "quotite": 0.75,
              "avant": {
                "salaireNet": 1108.47,
                "primeActivite": 757.99,
                "rsa": 0.0,
                "aideLogement": 402.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2491.55
              },
              "apres": {
                "salaireNet": 1199.99,
                "primeActivite": 800.15,
                "rsa": 0.0,
                "aideLogement": 376.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2599.23
              }
            },
            {
              "quotite": 0.8,
              "avant": {
                "salaireNet": 1182.37,
                "primeActivite": 820.5,
                "rsa": 0.0,
                "aideLogement": 381.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2606.95
              },
              "apres": {
                "salaireNet": 1279.99,
                "primeActivite": 786.31,
                "rsa": 0.0,
                "aideLogement": 351.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2640.39
              }
            },
            {
              "quotite": 0.85,
              "avant": {
                "salaireNet": 1256.26,
                "primeActivite": 814.12,
                "rsa": 0.0,
                "aideLogement": 359.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2652.47
              },
              "apres": {
                "salaireNet": 1359.99,
                "primeActivite": 772.48,
                "rsa": 0.0,
                "aideLogement": 327.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2682.55
              }
            },
            {
              "quotite": 0.9,
              "avant": {
                "salaireNet": 1330.17,
                "primeActivite": 802.74,
                "rsa": 0.0,
                "aideLogement": 338.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2693.99
              },
              "apres": {
                "salaireNet": 1439.99,
                "primeActivite": 758.64,
                "rsa": 0.0,
                "aideLogement": 303.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2724.72
              }
            },
            {
              "quotite": 0.95,
              "avant": {
                "salaireNet": 1404.07,
                "primeActivite": 791.35,
                "rsa": 0.0,
                "aideLogement": 314.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2732.51
              },
              "apres": {
                "salaireNet": 1520.0,
                "primeActivite": 744.81,
                "rsa": 0.0,
                "aideLogement": 279.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2766.89
              }
            },
            {
              "quotite": 1,
              "avant": {
                "salaireNet": 1477.95,
                "primeActivite": 779.97,
                "rsa": 0.0,
                "aideLogement": 293.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2774.01
              },
              "apres": {
                "salaireNet": 1600.0,
                "primeActivite": 730.97,
                "rsa": 0.0,
                "aideLogement": 255.0,
                "prestationsFamiliales": 223.09,
                "impotRevenu": -0.0,
                "revenuDisponible": 2809.06
              }
            }
          ]
        }
      },
      "financesPubliques": {
        "smicHoraire2027": 12.5316,
        "smicHoraireCible": 13.3264,
        "hausseSmic": 0.0634,
        "allegements2025Md": 76.46,
        "allegements2025Experts": 76.8,
        "hypotheses": {
          "bas": {
            "cout": -6.512,
            "prelevements": 4.868,
            "allegements": -1.983,
            "transferts": -1.644,
            "remunerationsPubliques": 0.0,
            "emploisPerdus": 0.0,
            "coutEmplois": 0.0,
            "releves": 2035440.0
          },
          "central": {
            "cout": -4.344,
            "prelevements": 2.942,
            "allegements": -1.343,
            "transferts": -1.402,
            "remunerationsPubliques": 0.0,
            "emploisPerdus": 0.0,
            "coutEmplois": 0.0,
            "releves": 2035440.0
          },
          "haut": {
            "cout": -3.878,
            "prelevements": 2.764,
            "allegements": -1.267,
            "transferts": -1.16,
            "remunerationsPubliques": 0.046,
            "emploisPerdus": 51257.831,
            "coutEmplois": 1.122,
            "releves": 2035440.0
          }
        }
      }
    }
  }
};

export const ENTREES = {
  "sources": {
    "montaigneSmic": {
      "titre": "Institut Montaigne, Législatives 2024, NFP : augmenter le Smic à 1 600 € net (de 1 398,70 € net au 1er janvier 2024, +14,4 % en euros constants ; revenu disponible des ménages +9,9 Md€)",
      "url": "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/augmenter-le-smic-a-1600-e-net/"
    },
    "smicJuin2026": {
      "titre": "Arrêté du 22 mai 2026 relatif au relèvement du salaire minimum de croissance : 12,31 € brut de l'heure au 1er juin 2026",
      "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054126589"
    },
    "plafondsLoyers2025": {
      "titre": "Arrêté du 5 septembre 2025 relatif au calcul des aides personnelles au logement : loyers plafonds au 1er octobre 2025",
      "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052212770"
    },
    "inseeSalaires2025": {
      "titre": "Insee Première n° 2132, Salaires dans le secteur privé en 2025, octobre 2026 : figure 3 (18 504 milliers d'EQTP) et tableau complémentaire 3 (salaire net mensuel en EQTP par centile, c5 à c99)",
      "url": "https://www.insee.fr/fr/statistiques/9087193"
    },
    "daresSmic2026": {
      "titre": "Dares Résultats n° 44, La revalorisation du Smic au 1er janvier 2026, octobre 2026 : graphique EC A (distribution des salaires horaires bruts en multiples du Smic, 2024)",
      "url": "https://dares.travail-emploi.gouv.fr/publication/la-revalorisation-du-smic-au-1er-janvier-2026"
    },
    "plfss2026Annexe4": {
      "titre": "PLFSS pour 2026, annexe 4, tableau 13 : réduction générale des cotisations patronales, 53 094 M€ en 2026 (prévision)",
      "url": "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1088679/file/PLFSS2026-Annexe4-20251014-183718-59-11_avec%20couverture-2.pdf"
    },
    "decret2026509": {
      "titre": "Décret n° 2026-509 du 12 juin 2026 : le Smic retenu pour la réduction générale est celui « applicable au 1er janvier 2026 » (art. D. 241-7 du code de la sécurité sociale)",
      "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054248488"
    },
    "senatPlfss2027": {
      "titre": "Sénat, rapport n° 144 (2026-2027) sur le PLFSS pour 2027 : le gel du Smic retenu pour les allègements majore les recettes de 4,2 Md€ en 2027",
      "url": "https://www.senat.fr/rap/l26-144-1/l26-144-1.html"
    },
    "goarantMuller2011": {
      "titre": "C. Goarant et L. Muller, Les effets des hausses du Smic sur les salaires mensuels dans les entreprises de 10 salariés ou plus de 2006 à 2009, Insee Références, Emploi et salaires, édition 2011 : pour 1 % de Smic, +0,38 point entre 1 et 1,1 Smic dans le trimestre, trois fois moins entre 1,1 et 1,2 Smic (0,13), quasi nul au-delà de 2 Smic ; à un an, +0,16 point entre 1 et 1,1 Smic, rien de significatif au-delà (figures 6 et 11)",
      "url": "https://www.insee.fr/fr/statistiques/fichier/1373824/empsal11f.pdf"
    },
    "bdfWp720": {
      "titre": "E. Gautier, S. Roux et M. Suarez Castillo, Banque de France, document de travail n° 720, 2019 : la diffusion de la hausse du Smic passe par les minima de branche",
      "url": "https://www.banque-france.fr/system/files/2023-04/wp_720.pdf"
    },
    "kramarzPhilippon2001": {
      "titre": "F. Kramarz et T. Philippon, The impact of differential payroll tax subsidies on minimum wage employment, document de travail IZA DP 219 (2000), tableau 1, p. 25 : de 1990 à 1992, probabilité d'être sans emploi un an après de 0,16 pour les salariés rattrapés par la hausse du coût minimum, élasticité différentielle de −1,64. Version publiée : Journal of Public Economics 82(1), 2001, p. 115-146, non lue",
      "url": "https://repub.eur.nl/pub/830/rm0006.pdf"
    },
    "jo20261020": {
      "titre": "Assemblée nationale, question écrite n° 16436, Grilles indiciaires sous le Smic, réponse au JO du 20 octobre 2026 : indice majoré minimum porté de 366 à 372 au 1er janvier 2027, « près de 400 000 agents publics »",
      "url": "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16436"
    },
    "resf2027": {
      "titre": "Rapport économique, social et financier, PLF 2027, 6 octobre 2026 : IPC 2027 +1,8 %, SMPT 2026 +2,0 % et 2027 +2,7 %",
      "url": "https://www.tresor.economie.gouv.fr/Articles/03454e04-445d-4ce6-832b-cff601a11485/files/56839f98-37fc-48d8-b502-81cac5a48cad"
    },
    "experts2025": {
      "titre": "Groupe d'experts sur le Smic, rapport du 25 novembre 2025 : 76,8 Md€ d'allègements en 2025 (calculs DG Trésor), dont 19,9 Md€ en 2024 pour les salaires entre 1 et 1,1 Smic",
      "url": "https://www.tresor.economie.gouv.fr/Articles/284b121f-b187-4280-b327-05f18064c3fa/files/1d1d1848-48bb-40a9-a14f-585b8072e716"
    }
  },
  "mois": "2026-09",
  "scenarios": {
    "NFP:programme2024": {
      "cible": {
        "net": 1600
      },
      "effet": null,
      "source": "programmeNFP",
      "haussePoint": {
        "valeur": 0.1,
        "source": "programmeNFP"
      }
    }
  },
  "zone": "zone_2",
  "quotites": [
    0.5,
    0.55,
    0.6,
    0.65,
    0.7,
    0.75,
    0.8,
    0.85,
    0.9,
    0.95,
    1
  ],
  "menages": {
    "seul": {
      "nom": "Personne seule",
      "court": "Seul",
      "conjoint": false,
      "enfants": []
    },
    "parentIsole": {
      "nom": "Parent seul, un enfant de 6 ans",
      "court": "Parent seul",
      "conjoint": false,
      "enfants": [
        "2020-01-01"
      ]
    },
    "couple": {
      "nom": "Couple, un seul salaire, deux enfants de 6 et 10 ans",
      "court": "Couple",
      "conjoint": true,
      "enfants": [
        "2020-01-01",
        "2016-01-01"
      ]
    }
  },
  "montaigne": {
    "source": "montaigneSmic",
    "smicNet2024": 1398.7,
    "hausseEurosConstants": 0.144,
    "coutMd": 19,
    "revenuBrutMd": 15.9,
    "prelevementsMd": 6,
    "revenuDisponibleMd": 9.9,
    "emploisPerdus": 300000
  },
  "financesPubliques": {
    "annee": 2027,
    "centilesNet2025": {
      "source": "inseeSalaires2025",
      "valeurs": {
        "c5": 1390.0,
        "c6": 1426.0,
        "c7": 1444.0,
        "c8": 1472.0,
        "c9": 1497.0,
        "c10": 1519.0,
        "c11": 1541.0,
        "c12": 1561.0,
        "c13": 1579.0,
        "c14": 1597.0,
        "c15": 1615.0,
        "c16": 1633.0,
        "c17": 1651.0,
        "c18": 1668.0,
        "c19": 1686.0,
        "c20": 1702.0,
        "c21": 1718.0,
        "c22": 1734.0,
        "c23": 1750.0,
        "c24": 1766.0,
        "c25": 1781.0,
        "c26": 1797.0,
        "c27": 1813.0,
        "c28": 1829.0,
        "c29": 1845.0,
        "c30": 1861.0,
        "c31": 1878.0,
        "c32": 1894.0,
        "c33": 1911.0,
        "c34": 1928.0,
        "c35": 1945.0,
        "c36": 1963.0,
        "c37": 1980.0,
        "c38": 1998.0,
        "c39": 2016.0,
        "c40": 2034.0,
        "c41": 2053.0,
        "c42": 2072.0,
        "c43": 2091.0,
        "c44": 2111.0,
        "c45": 2131.0,
        "c46": 2152.0,
        "c47": 2172.0,
        "c48": 2194.0,
        "c49": 2216.0,
        "c50": 2238.0,
        "c51": 2261.0,
        "c52": 2285.0,
        "c53": 2309.0,
        "c54": 2333.0,
        "c55": 2359.0,
        "c56": 2385.0,
        "c57": 2412.0,
        "c58": 2439.0,
        "c59": 2468.0,
        "c60": 2497.0,
        "c61": 2527.0,
        "c62": 2558.0,
        "c63": 2591.0,
        "c64": 2624.0,
        "c65": 2658.0,
        "c66": 2694.0,
        "c67": 2731.0,
        "c68": 2769.0,
        "c69": 2809.0,
        "c70": 2851.0,
        "c71": 2894.0,
        "c72": 2939.0,
        "c73": 2986.0,
        "c74": 3035.0,
        "c75": 3086.0,
        "c76": 3139.0,
        "c77": 3196.0,
        "c78": 3255.0,
        "c79": 3319.0,
        "c80": 3387.0,
        "c81": 3459.0,
        "c82": 3536.0,
        "c83": 3618.0,
        "c84": 3707.0,
        "c85": 3803.0,
        "c86": 3907.0,
        "c87": 4020.0,
        "c88": 4146.0,
        "c89": 4285.0,
        "c90": 4442.0,
        "c91": 4620.0,
        "c92": 4825.0,
        "c93": 5067.0,
        "c94": 5361.0,
        "c95": 5730.0,
        "c96": 6221.0,
        "c97": 6926.0,
        "c98": 8074.0,
        "c99": 10553.0
      }
    },
    "eqtp2025Milliers": {
      "source": "inseeSalaires2025",
      "valeur": 18504
    },
    "smicHoraire2025": 11.88,
    "croissanceSalaires": {
      "source": "resf2027",
      "2026": 0.02,
      "2027": 0.027
    },
    "revalorisationSmic2027": {
      "source": "resf2027",
      "valeur": 0.018
    },
    "diffusion": {
      "source": "goarantMuller2011",
      "central": [
        [
          1.0,
          1.1,
          0.16
        ]
      ],
      "haut": [
        [
          1.0,
          1.1,
          0.38
        ],
        [
          1.1,
          1.2,
          0.13
        ]
      ],
      "hautNulleA": 2.0
    },
    "kramarzPhilippon": {
      "source": "kramarzPhilippon2001",
      "probaSortie": 0.16,
      "elasticite": -1.64,
      "champMultipleMax": 1.2
    },
    "agentsPublics": {
      "source": "jo20261020",
      "indiceMinimum2027": 372,
      "pointMensuel": 4.92278,
      "agentsPresMinimum": 400000,
      "tauxEmployeur": 0.4
    },
    "reproduction": {
      "source": "experts2025",
      "allegements2025Md": 76.8,
      "tolerance": 0.05
    },
    "daresMultiples2024": {
      "source": "daresSmic2026",
      "moins1_05": 0.0491,
      "1_05a1_2": 0.1225,
      "1_2a1_4": 0.1798,
      "1_4a1_6": 0.1409,
      "1_6a1_8": 0.1031,
      "1_8a2": 0.0767
    },
    "montaigne": {
      "source": "montaigneSmic",
      "md": 19,
      "bas": 17,
      "haut": 21,
      "allegements": -21.5,
      "masseSalarialePublique": -3.7
    }
  }
};
