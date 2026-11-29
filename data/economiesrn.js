// Données du modèle des économies du RN (models/economiesrn.js). M€ courants sauf mention.
// Chaque valeur porte sa source dans SOURCES_ECONOMIES_RN. Un triplet { bas, central, haut } marque une valeur
// incertaine ; bas et haut désignent l'économie la plus faible et la plus forte.

export const SOURCES_ECONOMIES_RN = {
  programmeRN2024: {
    titre: "Rassemblement national, Élections législatives 2024, Un projet, une méthode, p. 4, 6, 7 et 10 (copie de La Gazette des communes, archivée le 5 juillet 2024)",
    url: "https://web.archive.org/web/20240705105459id_/https://www.lagazettedescommunes.com/telechargements/2024/07/programme-rn-legislatives2024.pdf",
  },
  dreesMinima2025: {
    titre: "Drees, Minima sociaux et prestations de solidarité, édition 2025, vue d'ensemble, tableau 2 (dépenses 2023)",
    url: "https://drees.solidarites-sante.gouv.fr/publications-documents-de-reference/panoramas-de-la-drees/minima-sociaux-et-prestations-sociales",
  },
  qe5157: {
    titre: "Assemblée nationale, question écrite n° 5157, réponse publiée au JO le 20 juin 2023, p. 5631 : Cnaf et CCMSA, foyers du RSA au 30 juin 2022",
    url: "https://questions.assemblee-nationale.fr/q16/16-5157QE.htm",
  },
  inseePib2023: {
    titre: "Insee, Comptes nationaux annuels en 2023 (base 2020) : PIB 2023, 2 822,5 Md€",
    url: "https://www.insee.fr/fr/statistiques/8068578",
  },
  senatSante2027: {
    titre: "Sénat, commission des finances, note de présentation de la mission Santé, PLF 2027, p. 10 et 11 (AME exécutée en 2025, crédits 2027)",
    url: "https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/Note_de_presentation_Sante_PLF_2027.pdf",
  },
  evinStefanini2023: {
    titre: "Rapport de la mission sur l'aide médicale de l'État (Évin, Stefanini), décembre 2023, p. 12 : part des dépenses hospitalières",
    url: "https://www.vie-publique.fr/files/rapport/pdf/292122.pdf",
  },
  amendementII866: {
    titre: "Assemblée nationale, PLF 2026, amendement n° II-866, Mme Bamana et le groupe Rassemblement National, 8 novembre 2025 : aide d'urgence vitale",
    url: "https://www.assemblee-nationale.fr/dyn/17/amendements/1906C/AN/866.pdf",
  },
  senatMedias2027: {
    titre: "Sénat, commission des finances, note de présentation Médias, livre et industries culturelles et Avances à l'audiovisuel public, PLF 2027, p. 41",
    url: "https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/NP_MLIC_AAP_2027.pdf",
  },
  lemondeRN2024: {
    titre: "Le Monde, 19 juin 2024, Législatives 2024 : le scénario du Rassemblement national pour la privatisation de l'audiovisuel public ne convainc pas le secteur ; propos du cabinet de Marine Le Pen, lus dans la citation de la fiche Institut Montaigne (citation seulement, aucun chiffre Montaigne repris), l'article étant réservé aux abonnés",
    url: "https://www.lemonde.fr/economie/article/2024/06/19/legislatives-2024-le-scenario-du-rassemblement-national-pour-la-privatisation-de-l-audiovisuel-public-ne-convainc-pas-le-secteur_6241494_3234.html",
  },
  senatImmigration2027: {
    titre: "Sénat, commission des finances, note de présentation Immigration, asile et intégration, PLF 2027 (programme 303)",
    url: "https://www.senat.fr/fileadmin/cru-1792598966/Commissions/Finances/2026-2027/PLF_2027/NP/Note_de_presentation_Immigration_PLF_27.pdf",
  },
  montaigneRSA: {
    titre: "Institut Montaigne, Législatives 2024, RN : RSA et prestations de solidarité réservés aux étrangers ayant 5 ans de travail",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/reserver-le-benefice-du-rsa-et-des-prestations-de-solidarites-aux-etrangers-ayant-au-moins-5-ans-dequivalent-temps-plein-travaille-en-france/",
  },
  montaigneAME: {
    titre: "Institut Montaigne, Législatives 2024, RN : suppression de l'AME et remplacement par l'aide d'urgence vitale",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/suppression-de-laide-medicale-detat-ame-et-remplacement-par-laide-durgence-vitale/",
  },
  montaigneAudiovisuel: {
    titre: "Institut Montaigne, Législatives 2024, RN : privatiser l'audiovisuel public",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/privatiser-laudiovisuel-public/",
  },
};

export const DONNEES = {
  // PIB nominal, Md€ (inseePib2023 ; 2025 et 2027 : data/retraites.js, inseePib2025 et resf2027).
  pib2023: 2822.5,

  // Programme (programmeRN2024, p. 6) : « conditionner à 5 années de travail en France l'accès aux prestations
  // sociales non-contributives comme le RSA ». Aucun texte du RN ne fixe d'autre paramètre.
  rsa: {
    // Dépenses 2023 (dreesMinima2025, tableau 2).
    depenses2023: 12218,
    autres2023: { primeActivite: 10545, ass: 1727 },
    // Foyers du RSA dont le responsable de dossier vient d'un pays hors UE et EEE, 30 juin 2022 (qe5157).
    partHorsUE: 0.156,
    // Part de ces foyers sans 5 ans de travail en France : aucune série officielle, hypothèse 749.
    sansCinqAns: { bas: 0.5, central: 0.75, haut: 1 },
  },

  // Programme (programmeRN2024, p. 4) : « Remplacement de l'Aide Médicale d'Etat par une Aide d'Urgence Vitale ».
  // Soins gardés (amendementII866) : maladies graves et soins urgents vitaux, grossesse, vaccinations.
  ame: {
    // AME de droit commun exécutée en 2025 ; crédits du PLF 2027 (senatSante2027).
    droitCommun2025: 1340,
    credits2027: 1137.3,
    // Part des soins gardés : l'hôpital fait 61 à 62 % des dépenses (evinStefanini2023) ; hypothèse 749 autour.
    partGardee: { bas: 0.8, central: 0.615, haut: 0.5 },
  },

  // Programme (programmeRN2024, p. 10) : « Privatiser l'audiovisuel public ». Périmètre (lemondeRN2024) : « le cabinet
  // de Marine Le Pen précise : à part France Médias Monde (France 24, RFI et MCD) [...] tout le reste serait proposé
  // à la vente ». Date : Jordan Bardella, France 3, 16 juin 2024, « à terme » (montaigneAudiovisuel).
  audiovisuel: {
    // Avances 2027 (senatMedias2027, p. 41), M€ ; France Médias Monde (306,98) reste public.
    perimetre: { franceTelevisions: 2378.65, radioFrance: 645.6, arteFrance: 298.11, ina: 102.92, tv5Monde: 84.24 },
    franceMediasMonde: 306.98,
    // Part privatisée en 2027 : entière au central (mesure sans date), moitié au bas (« à terme »).
    partPrivatisee: { bas: 0.5, central: 1, haut: 1 },
  },

  // Asile (programmeRN2024, p. 6) : « Instaurer l'obligation de dépôt des demandes d'asile dans les ambassades et
  // consulats ». Base officielle, en regard du chiffre Montaigne (senatImmigration2027), M€ de CP du PLF 2027.
  asile: { action02: 1314.9, ada: 225.5, dna: 934 },

  // Chiffres Montaigne, Md€ par an à horizon 2027 (synthèse RN, montaigneRN dans data/programmes.js).
  montaigne: {
    immigration: 8,
    rsa: 2.6,
    asile: 1.2,
    ame: 0.7,
    audiovisuel: { texte: 1.6, tableau: 2 },
    autresEconomies: 4.4,
    ars: 3.6,
  },

  // RN, contre-budget 2027 du groupe (data/partis.js, cbRn2027), rang 1 : « Remplacement de l'AME par l'AMU », « Réserver
  // les prestations de solidarité aux étrangers ayant au moins 5 ans ETP travaillés en France », « Baisse de la dotation à
  // l'audiovisuel public, puis privatisation (sauf FranceInfo, Arte, OM, etc) ». Arte France est une ligne du périmètre :
  // hors de la base. « etc. » reste ouvert : les exceptions de l'amendement 5 au texte n° 3434 (9 novembre 2026) sont
  // citées sur la page, jamais retirées de la base.
  rn2027: { texte: "cbRn2027", audiovisuelSauf: ["arteFrance"] },
};
