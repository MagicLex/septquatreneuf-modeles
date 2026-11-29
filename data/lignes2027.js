// Mesures des textes de rang 1 des partis d'aujourd'hui qu'aucun modèle ne chiffre pour eux, relevé du 29 novembre 2026,
// une ligne par mesure. modele : le modèle qui en prend le paramètre, sans ligne pour ce parti ;
// sinon raison : pourquoi aucun modèle ne la chiffre. Une mesure chiffrée par un modèle (lignesPartis, fiscalité) n'est pas ici.
export const NON_CHIFFREES_2027 = {
  LFI: [
    { mesure: "Smic à 1 700 € net", modele: "smic" },
    { mesure: "APL +10 %", modele: "residuels" },
    { mesure: "Musées gratuits", modele: "residuels" },
    { mesure: "Lutte contre les violences sexistes et sexuelles", modele: "residuels" },
    { mesure: "200 000 logements publics par an", modele: "residuels" },
    { mesure: "AME élargie", modele: "economiesrn" },
    { mesure: "Gratuité de l'école", modele: "servicespublics" },
    { mesure: "Culture à 1 % du PIB", modele: "servicespublics" },
    { mesure: "Garantie d'autonomie des jeunes", modele: "servicespublics" },
    { mesure: "500 000 places d'accueil du jeune enfant", modele: "servicespublics" },
    { mesure: "Taxe Zucman de 2 % et exit tax", raison: "base au-delà de 100 M€ non mesurée par une donnée officielle ; aucun modèle d'exit tax", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "TVA grand luxe", raison: "aucun modèle, liste et taux absents", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "Taxe sur les superprofits", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "Impôt sur les sociétés progressif", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "Successions cumulées sur la vie", raison: "le modèle successions ne suit pas les dons sur la vie", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "Hausse des minima sociaux", raison: "montant des minima absent, aucun modèle", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre2" },
    { mesure: "Taxe sur les transactions financières", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/une-economie-au-service-des-besoins/chapitre3" },
    { mesure: "Première tranche gratuite d'énergie et d'eau", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
    { mesure: "Garantie d'emploi au Smic", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
    { mesure: "Fin des avantages fiscaux de la capitalisation", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
    { mesure: "Compensation des exonérations de cotisations", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
    { mesure: "Heures supplémentaires majorées", raison: "heuresSup chiffre les exonérations, pas la majoration", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre1" },
    { mesure: "10 000 places d'Ehpad publics par an", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre2" },
    { mesure: "Gratuité des crèches publiques", raison: "le modèle crèches chiffre des places, pas la gratuité", url: "https://melenchon2027.fr/programme/livre/mettre-en-securite-sociale/chapitre3" },
    { mesure: "Gratuité de l'enseignement supérieur", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/le-gout-du-futur-aux-nouvelles-frontieres-de-l-humanite/chapitre2" },
    { mesure: "Isolation de 700 000 logements par an", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3" },
    { mesure: "500 000 emplois agricoles", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/pour-une-bifurcation-ecologique-et-sociale/chapitre3" },
    { mesure: "Taxe d'habitation progressive", raison: "aucun modèle", url: "https://melenchon2027.fr/programme/livre/fonder-la-6e-republique/chapitre3" },
  ],
};

// Libellés des lignes fiscales hors modèle (data/fiscalite.js, ENTREES.partis.lignes), par clé de mesure.
export const LIBELLES_FISCAUX_HORS = {
  cvae: "CVAE remplacée par un nouvel impôt sur les entreprises",
  cotisationUniverselle: "Cotisation sociale universelle progressive",
  quotientConjugal: "Fin du quotient conjugal",
  fusionIrCsg: "Fusion de l'impôt sur le revenu, de la CSG et de la CRDS",
  irTranchesBasses: "Impôt sur le revenu réduit pour les tranches basses",
  csgProgressive: "CSG progressive et un point de plus",
};
