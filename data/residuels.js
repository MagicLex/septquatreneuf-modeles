// Données du modèle des mesures des restes « Autres mesures » (models/residuels.js). M€ courants sauf mention.
// Chaque valeur porte sa source dans SOURCES_RESIDUELS ; montaigne : chiffre de la synthèse ou des micro-chiffrages, Md€.

export const SOURCES_RESIDUELS = {
  senatLogement2027: {
    titre: "Sénat, rapport général n° 156 (2026-2027) sur le PLF 2027, tome III, annexe 5a, Cohésion des territoires (logement), 19 novembre 2026, p. 13, 24, 48 à 52, 58, 61, 64 à 69",
    url: "https://www.senat.fr/rap/l26-156-35-1/l26-156-35-11.pdf",
  },
  pap2026Cohesion: {
    titre: "Projet annuel de performances 2026, mission Cohésion des territoires, programme 109, p. 62 à 64",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087954/file/PAP2026_BG_Cohesion_territoires_VA.pdf",
  },
  bilanLogementSocial2024: {
    titre: "Ministère du Logement, Bilan 2024 du logement social, communiqué du 28 janvier 2025 : 98 682 logements sociaux financés",
    url: "https://www.ecologie.gouv.fr/presse/bilan-2024-du-logement-social-valerie-letard-souhaite-poursuivre-dynamique-relance",
  },
  vm2026Tome2: {
    titre: "PLF 2026, Évaluation des voies et moyens, tome II, dépenses fiscales 730210 et 730216 (p. 165 et 166), 050102 (p. 200), 210313 (p. 110)",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf",
  },
  sdesCompteLogement2024: {
    titre: "SDES, Compte du logement 2024, novembre 2025, figures 5.13 (avantages de taux, p. 61) et 5.19 (TVA réduite du logement social, p. 63)",
    url: "https://www.statistiques.developpement-durable.gouv.fr/media/8828/download?inline",
  },
  sgfgasPtz: {
    titre: "SGFGAS, Base de données PTZ 1995-2021 (opendataptz2022.csv, données arrêtées au 31 mars 2022), data.gouv.fr : prêts émis par année, type (neuf, ancien) et zone",
    url: "https://www.data.gouv.fr/datasets/base-de-donnees-ptz-prets-a-taux-zero",
  },
  ptzMinistere: {
    titre: "Ministère du Logement, Le prêt à taux zéro, page mise à jour le 18 septembre 2026 : 72 906 PTZ émis en 2025, montant moyen 57 834 €",
    url: "https://www.ecologie.gouv.fr/acheter-investir-renover/pret-taux-zero",
  },
  ptzBilan2024: {
    titre: "Ministère du Logement, communiqué du 1er février 2025 : près de 45 000 PTZ en 2024, plus de 25 000 dans le neuf, plus de 17 000 dans l'ancien, 3 900 en HLM",
    url: "https://www.ecologie.gouv.fr/presse/valerie-letard-salue-lessor-du-pret-taux-zero-son-renforcement-espere-2025",
  },
  dpt2026Egalite: {
    titre: "Document de politique transversale, Politique de l'égalité entre les femmes et les hommes, PLF 2026, axe « Combattre les violences faites aux femmes », p. 21",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1090092/file/x.pdf",
  },
  pap2026Solidarite: {
    titre: "Projet annuel de performances 2026, mission Solidarité, insertion et égalité des chances, programme 137, actions 25 et 26, p. 101",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1088038/file/x.pdf",
  },
  sdesBilanTransports2024: {
    titre: "SDES, Bilan annuel des transports en 2024, fiche A3, figure A3-1 : dépenses des ménages en transport collectif, 2024, p. 44",
    url: "https://www.statistiques.developpement-durable.gouv.fr/media/8868/download?inline",
  },
  vm2026Taux: {
    titre: "PLF 2026, Évaluation des voies et moyens, tome II, p. 10 : taux de 10 % pour le transport de voyageurs (CGI, art. 279, b quater)",
    url: "https://www.assemblee-nationale.fr/dyn/dyn/contenu/visualisation/1087933/file/Voies_et_moyens_Tome_2_2026.pdf",
  },
  senatTarifsCulture: {
    titre: "Sénat, rapport d'information n° 828 (2025-2026) sur la tarification des établissements culturels, 1er juillet 2026, p. 6, 24, 55 et 65",
    url: "https://www.senat.fr/rap/r25-828/r25-8281.pdf",
  },
};

export const DONNEES = {
  // PLF 2027, programme 109 action 01 (aides personnelles), moins les frais de gestion de la Cnaf.
  apl: {
    hausse: 0.1,
    plf2027: { action01: 16511.1, frais: 165 },
    lfi2026: { action01: 16562.7, frais: 331 },
  },
  logements: {
    cible: 200000,
    finances: { 2024: 98682, 2025: 102094 },
    fnapCP2027: 352.8,
    tvaNeuf2024: 1318.7,
    tvaDepensesFiscales2025: { "730210": 560, "730216": 505 },
    avantageTauxLLS2024: 747,
    tfpbEtat2026: 66,
    tfpbLocaux: 2640000,
  },
  // Prêts de l'ancien et du neuf par zone : extraits de la base SGFGAS (filtre an, type, zoco).
  ptz: {
    ancien2017: { A: 1463, B1: 3664 },
    neuf2017: { A: 20712, B1: 19474, B2: 17710, C: 36964 },
    ancien2010: { A: 38157, B: 74988, C: 68782 },
    neuf2010: { A: 9205, B: 33218, C: 61245 },
    prets2024: 45000,
    neuf2024: 25000,
    ancien2024: 17000,
    prets2025: 72906,
    avantageTaux2024: 1170,
  },
  rls: { 2025: 1100, 2027: 900, partApl: 0.98 },
  vss: { cible: 2600, axeDPT2026: 562.320467, p137Actions25et26: 44.841005 + 26.371455 },
  transports: {
    tauxActuel: 0.1,
    tauxNFP: 0.055,
    menages2024: { ferroviaire: 8530, routier: 8440, combine: 2913, maritime: 543 },
  },
  musees: {
    billetterie2025: { operateurs175: 418.8, avecGrandPalais: 428.0, cmn: 93.1 },
    grands2025: { louvre: 134.1, versailles: 95.5, orsay: 0.454 * 104.2, pompidou: 0.057 * 183.2, quaiBranly: 0.08 * 57.3, picasso: 5.9 },
  },
};

// Chiffres Montaigne, Md€ par an. Les postes sans paramètre dans aucun texte du NFP gardent ce chiffre (docs/PHILOSOPHY.md).
export const MONTAIGNE_NFP = {
  apl: 1.5,
  logements: 2.1,
  ptz: 0.3,
  rls: 1.3,
  vss: 2.1,
  // 1,2 au total : 1,5 % × 32,6 Md€ pour la TVA (0,49), 1,4/65 × 32,6 Md€ pour la gratuité ciblée (0,70).
  transportsTva: 0.015 * 32.6,
  transportsGratuite: (1.4 / 65) * 32.6,
  musees: 0.3,
  garantieLoyers: 2.3,
  soin: 4.6,
  avancesPme: 3.5,
  emploisAides: 2.6,
  bio: 2.4,
  fondsTpe: 1.3,
  recherche: 0.7,
  nuitHopital: 0.6,
  isolation: 0.46,
  batimentsPublics: 0.2,
  fraude: 0.1,
};
