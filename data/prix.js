// Données du modèle du blocage des prix (models/prix.js). Chaque valeur porte sa source dans SOURCES_PRIX.

export const SOURCES_PRIX = {
  programmeNFPprix: {
    titre: "Nouveau Front populaire, Contrat de législature, 14 juin 2024, p. 4 : « Bloquer les prix des biens de première nécessité dans l'alimentation, l'énergie et les carburants par décret »",
    url: "https://lafranceinsoumise.fr/wp-content/uploads/2024/06/PROGRAMME-FRONT-POPULAIRE.pdf",
  },
  lfiPpl419: {
    titre: "Assemblée nationale, proposition de loi n° 419 rectifiée visant à bloquer les prix de l'énergie, M. Dufour, Mme Ratenon, Mme Panot et les députés du groupe LFI-NFP, 15 octobre 2024 : art. 1 (blocage « pour une durée de douze mois »), art. 2 (pertes des fournisseurs « pas compensées par l'État »)",
    url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b0419_proposition-loi",
  },
  lfiPpl4743: {
    titre: "Assemblée nationale, proposition de loi n° 4743 visant au blocage des prix, M. Bernalicis, M. Mélenchon, Mme Panot et les députés du groupe LFI, 30 novembre 2021 : art. 2 (« a minima le blocage des prix de cinq fruits et légumes de saison »), sans compensation",
    url: "https://www.assemblee-nationale.fr/dyn/15/textes/l15b4743_proposition-loi",
  },
  inseeIpcBase2025: {
    titre: "Insee, indice des prix à la consommation, base 2025, ensemble des ménages, France, séries mensuelles 011814676 (01.1), 011815807 (04.5.1), 011815822 (04.5.2), 011815844 (04.5.3), 011816628 (07.2.2), juillet 2024 et octobre 2026",
    url: "https://bdm.insee.fr/series/sdmx/data/IPC-2025",
  },
  inseeConsoFonction2025: {
    titre: "Insee, Comptes de la Nation 2025, dépense de consommation des ménages par fonction (COICOP), prix courants, T_CONSO_EFF_FONCTION, feuille MEURcour",
    url: "https://www.insee.fr/fr/statistiques/fichier/8988813/T_CONSO_EFF_FONCTION_fr.xlsx",
  },
  cgiTva: {
    titre: "Code général des impôts, art. 278 (taux normal de 20 %) et art. 278-0 bis (taux réduit de 5,5 % sur les produits alimentaires)",
    url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069577/LEGISCTA000006191599/",
  },
  resf2027: {
    titre: "Rapport économique, social et financier, PLF 2027, 6 octobre 2026 : tableau 1 p. 88 (IPC 2027 +1,8 %), tableau 7 p. 190 (consommation des ménages en valeur 2026 +2,6 %, 2027 +2,8 %)",
    url: "https://www.tresor.economie.gouv.fr/Articles/03454e04-445d-4ce6-832b-cff601a11485/files/56839f98-37fc-48d8-b502-81cac5a48cad",
  },
  ccomptesBoucliers2024: {
    titre: "Cour des comptes, Les mesures exceptionnelles de lutte contre la hausse des prix de l'énergie, rapport public thématique, mars 2024, annexe 4 : coût cumulé 2021 à 2024 (électricité 44 222 M€, gaz 8 117 M€, carburants 11 877 M€)",
    url: "https://www.ccomptes.fr/fr/publications/les-mesures-exceptionnelles-de-lutte-contre-la-hausse-des-prix-de-lenergie",
  },
  berezvaiHelfrich2024: {
    titre: "Z. Berezvai et D. Helfrich, « The impact of a short-term fuel price cap on market prices after its removal: Evidence from Hungary », Energy Strategy Reviews 54, 2024, 101472 : prix de l'essence 21,5 % sous le contrôle synthétique pendant le plafond, 12 % au-dessus dans les dix mois qui suivent (cité, non reproduit)",
    url: "https://doi.org/10.1016/j.esr.2024.101472",
  },
  imfHongrie2023: {
    titre: "FMI, Hungary, Selected Issues Paper SIP/2023/004 : les plafonds de prix alimentaires n'ont pas ralenti l'inflation alimentaire (document de travail, non évalué par les pairs, cité seulement)",
    url: "https://www.imf.org/-/media/files/publications/selected-issues-papers/2023/english/sipea2023004.pdf",
  },
  montaigneBlocage: {
    titre: "Institut Montaigne, Législatives 2024, NFP : bloquer les prix des produits de première nécessité (9 Md€ dans la synthèse, 24 Md€ de 9 à 38 sur la fiche, d'après la Cour des comptes)",
    url: "https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/bloquer-les-prix-des-produits-de-premiere-necessite/",
  },
};

// Produits bloqués : indice IPC au gel (juillet 2024, décret dans les 15 premiers jours) et au dernier mois publié,
// consommation 2025 (M€ TTC) et taux de TVA en vigueur.
export const PRODUITS = {
  alimentation: { coicop: "01.1", ipcGel: 99.12, ipcDernier: 101.42, conso2025: 175713.1, tva: 0.055 },
  electricite: { coicop: "04.5.1", ipcGel: 114.19, ipcDernier: 101.11, conso2025: 39014.2, tva: 0.2 },
  gaz: { coicop: "04.5.2", ipcGel: 93.19, ipcDernier: 125.13, conso2025: 18121.2, tva: 0.2 },
  fioul: { coicop: "04.5.3", ipcGel: 106.68, ipcDernier: 167.02, conso2025: 2843.6, tva: 0.2 },
  carburants: { coicop: "07.2.2", ipcGel: 105.64, ipcDernier: 134.83, conso2025: 49483.9, tva: 0.2 },
};

export const DONNEES = {
  moisGel: "2024-07",
  moisDernier: "2026-10",
  // RESF 2027 : prix 2027, consommation en valeur 2026 et 2027.
  prix2027: 1.018,
  consommation2026: 1.026,
  consommation2027: 1.028,
  // PPL n° 419, art. 1 : douze mois à compter de la promulgation, donc fini avant 2027.
  dureeMois: 12,
  compensationEtat: 0,
  montaigne: { synthese: 9, fiche: 24, ficheBas: 9, ficheHaut: 38, source: "montaigneBlocage" },
  boucliers2021a2024: { electricite: 44222, gaz: 8117, carburants: 11877, total: 71719, source: "ccomptesBoucliers2024" },
};
