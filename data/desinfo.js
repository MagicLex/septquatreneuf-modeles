// Données de l'article sur les fausses informations en ligne (models/desinfo.js, models/cascades.js).
// Les citations des rapports VIGINUM sont dans desinfo-rapports.json, mot pour mot, avec leur page ;
// desinfo/verifier.py vérifie chacune sur le PDF. Les chiffres des études sont recopiés de la source
// primaire, avec la phrase qui les porte.

// Règle d'inclusion, fixée avant le décompte : tout rapport d'analyse publié par VIGINUM ou le SGDSN
// sur une opération informationnelle, du premier (13 juin 2023) au 29 novembre 2026. Une opération
// compte si un rapport la nomme ; les alias qu'un rapport donne lui-même sont fusionnés.
export const INCLUSION = {
  editeur: "VIGINUM et SGDSN",
  liste: "https://www.sgdsn.gouv.fr/viginum/publications",
  debut: "2023-06-13",
  fin: "2026-11-29",
};

// Publications de la liste VIGINUM qui n'analysent pas d'opération, avec leur catégorie.
export const EXCLUS = [
  { titre: "Créateurs de contenus, les bons réflexes pour ne pas se faire manipuler", date: "2026-11-09", raison: "guide de sensibilisation" },
  { titre: "Protéger le débat public numérique durant l'élection présidentielle 2027", date: "2026-11-09", raison: "dispositif de protection, sans analyse d'opération" },
  { titre: "Kits de sensibilisation sur les ingérences numériques étrangères", date: "2026-03-13", raison: "kit de sensibilisation" },
  { titre: "Définitions et objectifs du concept de « mode opératoire informationnel » (MOI)", date: "2026-01-22", raison: "note de définitions" },
  { titre: "Rapport d'activité 2024 - Viginum", date: "2025-12-30", raison: "rapport d'activité" },
  { titre: "Publication d'un guide de sensibilisation à la menace informationnelle à destination des acteurs économiques français", date: "2025-12-16", raison: "guide de sensibilisation" },
  { titre: "Protection du débat public numérique en contexte électoral - Publication d'un guide de sensibilisation", date: "2025-12-08", raison: "guide de sensibilisation" },
  { titre: "Défis et « opportunités » de l'intelligence artificielle dans la lutte contre les manipulations de l'information", date: "2025-02-07", raison: "note sur l'intelligence artificielle" },
];

// Nom retenu pour chaque opération, depuis le nom qu'elle porte dans chaque rapport.
// null : opération que le rapport ne nomme pas, hors décompte.
export const ALIAS = {
  "RRN (Reliable Recent News)": "RRN (Doppelgänger)",
  "RRN (Doppelganger)": "RRN (Doppelgänger)",
  "RRN (Reliable Recent News, aka Doppelgänger, Ruza Flood; sub-network Revolubots / Undercut)": "RRN (Doppelgänger)",
  "Portal Kombat": "Portal Kombat",
  "Matriochka": "Matriochka",
  "Matriochka (aka Storm-1679, Overload)": "Matriochka",
  "Storm-1679": "Matriochka",
  "OLIMPIYA": "OLIMPIYA",
  "Storm-1516": "Storm-1516",
  "Spamouflage": "Spamouflage",
  "UN-notorious BIG (Baku Initiative Group et cluster de 423 comptes X)": "Baku Initiative Group (BIG)",
  "Voice of Europe": "Voice of Europe",
  "Une autre Ukraine (Drougaïa Ukraïna)": "Une autre Ukraine",
  "Euromore": "Euromore",
  "Stop Erdogan / fausses manifestations anti-ukrainiennes": "Stop Erdogan",
  "Mriya (media of the BRPU separatist project)": "Mriya",
  "Projet Lakhta (Internet Research Agency, IRA)": "Projet Lakhta (IRA)",
  "African Initiative (agence de presse et associations locales)": "African Initiative",
  "AI-Freak (aka StopNews / Stop News)": "AI-Freak",
  "CopyCop": "CopyCop",
  "Hydras Danbau": "Hydras Danbau",
  "Rokh Solis": "Rokh Solis",
  "GlobUs (incl. « Avenir du Congo », « Global Insights », « Regard sur le monde »)": "GlobUs",
  "Campagne pro-GEORGESCU sur TikTok (élection présidentielle roumaine 2024), unnamed": null,
  "Comptes TikTok francophones animés depuis l’étranger (fermes à contenu), unnamed": null,
  "Écosystème de comptes @bloggers_africa, @afrorythme, @samba24305 (dessins animés IA), unnamed": null,
  "(aucune opération nommée)": null,
};

// Pays auquel le rapport rattache l'opération, d'après ses propres mots (champ acteur des citations).
// null : acteur privé sans État.
export const PAYS = {
  "RRN (Doppelgänger)": "Russie", "Portal Kombat": "Russie", "Matriochka": "Russie", "Storm-1516": "Russie",
  "OLIMPIYA": "Azerbaïdjan", "Baku Initiative Group (BIG)": "Azerbaïdjan", "Spamouflage": "Chine",
  "Voice of Europe": "Russie", "Une autre Ukraine": "Russie", "Euromore": "Russie", "Stop Erdogan": "Russie",
  "Mriya": "Russie", "Projet Lakhta (IRA)": "Russie", "African Initiative": "Russie", "AI-Freak": "Russie",
  "CopyCop": "Russie", "GlobUs": "Russie", "Hydras Danbau": null, "Rokh Solis": null,
};

// Rapports du Service européen pour l'action extérieure (SEAE) sur les manipulations de
// l'information et ingérences étrangères (FIMI). Chiffres lus dans le texte ou sur la figure citée.
export const SEAE = [
  {
    cle: "seae1", titre: "1st EEAS Report on Foreign Information Manipulation and Interference Threats", date: "2023-02-07",
    url: "https://www.eeas.europa.eu/sites/default/files/documents/2023/EEAS-DataTeam-ThreatReport-2023..pdf",
    incidents: 100, periode: "octobre à décembre 2022", canauxAttribues: { Russie: 207, Chine: 38 }, canauxNonAttribues: 371,
    citation: "attributed to the online ecosystems of Russia (207 channels) and China (38 channels). The remaining 60% (371 channels)", page: 20,
  },
  {
    cle: "seae2", titre: "2nd EEAS Report on Foreign Information Manipulation and Interference Threats", date: "2024-01-23",
    url: "https://www.eeas.europa.eu/sites/default/files/documents/2024/EEAS-2nd-Report%20on%20FIMI%20Threats-January-2024_0.pdf",
    incidents: 750, periode: "1er décembre 2022 au 30 novembre 2023",
    citation: "This edition is based on 750 investigated FIMI incidents between 1 December 2022 and 30 November 2023.", page: 5,
  },
  {
    cle: "seae3", titre: "3rd EEAS Report on Foreign Information Manipulation and Interference Threats", date: "2025-03-19",
    url: "https://www.eeas.europa.eu/sites/default/files/documents/2025/EEAS-3nd-ThreatReport-March-2025-05-Digital-HD.pdf",
    incidents: 505, periode: "4 novembre 2023 au 4 novembre 2024", partX: 0.88, casFrance: 152,
    citation: "After Ukraine, France was also one of the primary targets of hostile actors, with 152 cases detected by the EEAS that originated from the Russian and Chinese FIMI ecosystem.", page: 9,
  },
];

// Fourchettes publiées : chaque borne vient d'une étude. Une prépublication n'y figure jamais seule.
export const FOURCHETTES = {
  partDuRegime: ["allen2020", "altay2026"],
  concentration: ["grinberg2019", "eady2023", "altay2026"],
};

// Études. relu : la phrase recopiée de la source primaire. prepublication : non relue par des pairs.
export const ETUDES = {
  vosoughi2018: {
    auteurs: "Vosoughi, Roy, Aral", titre: "The spread of true and false news online", revue: "Science 359", annee: 2018,
    doi: "10.1126/science.aap9559", donnees: "sur accord avec Twitter, sans redistribution",
    chiffres: {
      cascades: 126_000, personnes: 3_000_000, debut: 2006, fin: 2017, top: 0.01, seuil: 1_500,
      vraiRarementAuDela: 1_000, fauxTop1Bas: 1_000, fauxTop1Haut: 100_000, foisPlusLent1500: 6, plusRetweete: 0.7,
    },
    relu: [
      "Whereas the truth rarely diffused to more than 1000 people, the top 1% of false-news cascades routinely diffused to between 1000 and 100,000 people",
      "It took the truth about six times as long as falsehood to reach 1500 people",
      "falsehoods were 70% more likely to be retweeted than the truth",
      "accelerated the spread of true and false news at the same rate",
    ],
  },
  juul2021: {
    auteurs: "Juul, Ugander", titre: "Comparing information diffusion mechanisms by matching on cascade size", revue: "PNAS 118 (46)", annee: 2021,
    doi: "10.1073/pnas.2100786118",
    relu: [
      "for false- and true-news cascades, the reported structural differences can almost entirely be explained by false-news cascades being larger",
      "differences in the depth, breadth, structural virality, and speed of false- and true-news cascades disappear",
      "one might even argue that true news diffuses slightly faster than false news when cascade sizes are comparable",
    ],
  },
  slaughter2025: {
    auteurs: "Slaughter, Peytavin, Ugander, Saveski", titre: "Community notes reduce engagement with and diffusion of false information online", revue: "PNAS 122 (38)", annee: 2025,
    doi: "10.1073/pnas.2503413122", chiffres: { publications: 40_078, repartagesApresNote: 0.461, repartagesSurLaVie: 0.116 },
    relu: ["We estimate that, on average, the notes resulted in reductions of 46.1% in reposts", "Over the posts’ entire lifespans, these reductions amount to 11.6% fewer reposts"],
  },
  chuai2024: {
    auteurs: "Chuai, Tian, Pröllochs, Lenzini", titre: "Did the Roll-Out of Community Notes Reduce Engagement With Misinformation on X/Twitter?", revue: "Proc. ACM HCI (CSCW)", annee: 2024,
    doi: "10.1145/3686967",
    relu: ["we find no evidence that the introduction of Community Notes significantly reduced engagement with misleading tweets on X/Twitter", "Community Notes might be too slow to effectively reduce engagement with misinformation in the early (and most viral) stage of diffusion"],
  },
  solovev2022: {
    auteurs: "Solovev, Pröllochs", titre: "Moral Emotions Shape the Virality of COVID-19 Misinformation on Social Media", revue: "WWW '22", annee: 2022,
    doi: "10.1145/3485447.3512266", chiffres: { cascades: 10_610 },
    relu: ["The data comprises N = 10,610 rumor cascades that have been retweeted more than 24 million times."],
  },
  shao2018: {
    auteurs: "Shao et al.", titre: "The spread of low-credibility content by social bots", revue: "Nature Communications 9", annee: 2018,
    doi: "10.1038/s41467-018-06930-7",
    relu: ["We find evidence that social bots played a disproportionate role in spreading articles from low-credibility sources."],
  },
  grinberg2019: {
    auteurs: "Grinberg et al.", titre: "Fake news on Twitter during the 2016 U.S. presidential election", revue: "Science 363", annee: 2019,
    doi: "10.1126/science.aau2706", chiffres: { partageurs: 0.001, partPartages: 0.8, exposes: 0.01, partExpositions: 0.8 },
    relu: ["Only 1% of individuals accounted for 80% of fake news source exposures, and 0.1% accounted for nearly 80% of fake news sources shared."],
  },
  guess2019: {
    auteurs: "Guess, Nagler, Tucker", titre: "Less than you think: Prevalence and predictors of fake news dissemination on Facebook", revue: "Science Advances 5", annee: 2019,
    doi: "10.1126/sciadv.aau4586",
    relu: ["sharing this content was a relatively rare activity", "users over 65 shared nearly seven times as many articles from fake news domains as the youngest age group"],
  },
  allen2020: {
    auteurs: "Allen et al.", titre: "Evaluating the fake news problem at the scale of the information ecosystem", revue: "Science Advances 6", annee: 2020,
    doi: "10.1126/sciadv.aay3539", chiffres: { partRegime: 0.0015 },
    relu: ["fake news comprises only 0.15% of Americans’ daily media diet"],
  },
  altay2026: {
    auteurs: "Altay", titre: "Rare on screens but on everyone's mind: a systematic review of misinformation prevalence, exposure, and concentration", revue: "PsyArXiv", annee: 2026,
    doi: "10.31234/osf.io/sgvr8_v1", prepublication: true, chiffres: { etudes: 443, partConsommation: 0.013, top1: 0.7 },
    relu: ["In behavioural studies, misinformation is a median 1.3% of what people consume online", "The top 1% of users account for a median 70% of misinformation sharing or exposure."],
  },
  altay2023: {
    auteurs: "Altay, Berriche, Acerbi", titre: "Misinformation on Misinformation: Conceptual and Methodological Challenges", revue: "Social Media + Society", annee: 2023,
    doi: "10.1177/20563051221150412",
    relu: ["falsehoods do not spread faster than the truth; how we define (mis)information influences our results and their practical implications"],
  },
  budak2024: {
    auteurs: "Budak, Nyhan, Rothschild, Thorson, Watts", titre: "Misunderstanding the harms of online misinformation", revue: "Nature 630", annee: 2024,
    doi: "10.1038/s41586-024-07417-w",
    relu: ["we document a pattern of low exposure to false and inflammatory content that is concentrated among a narrow fringe with strong motivations to seek out such information"],
  },
  eady2023: {
    auteurs: "Eady et al.", titre: "Exposure to the Russian Internet Research Agency foreign influence campaign on Twitter in the 2016 US election and its relationship to attitudes and voting behavior", revue: "Nature Communications 14", annee: 2023,
    doi: "10.1038/s41467-022-35576-9", terrain: "avril à novembre 2016", chiffres: { exposes: 0.01, partExpositions: 0.7 },
    relu: ["only 1% of users accounted for 70% of exposures", "we find no evidence of a meaningful relationship between exposure to the Russian foreign influence campaign and changes in attitudes, polarization, or voting behavior"],
  },
  bail2020: {
    auteurs: "Bail et al.", titre: "Assessing the Russian Internet Research Agency's impact on the political attitudes and behaviors of American Twitter users in late 2017", revue: "PNAS 117", annee: 2020,
    doi: "10.1073/pnas.1906420116", terrain: "fin 2017", chiffres: { repondants: 1_239 },
    relu: ["we find no evidence that interaction with IRA accounts substantially impacted 6 distinctive measures of political attitudes and behaviors over a 1-mo period"],
  },
  golovchenko2020: {
    auteurs: "Golovchenko, Buntain, Eady, Brown, Tucker", titre: "Cross-Platform State Propaganda: Russian Trolls on Twitter and YouTube during the 2016 U.S. Presidential Election", revue: "International Journal of Press/Politics 25", annee: 2020,
    doi: "10.1177/1940161220912682",
    relu: ["although IRA accounts promoted links to both sides of the ideological spectrum, “conservative” trolls were more active than “liberal” ones"],
  },
  freelon2022: {
    auteurs: "Freelon, Bossetta, Wells, Lukito, Xia, Adams", titre: "Black Trolls Matter: Racial and Ideological Asymmetries in Social Media Disinformation", revue: "Social Science Computer Review 40", annee: 2022,
    doi: "10.1177/0894439320914853",
    sujet: "se présenter en militant noir", relu: ["to be the most effective predictor of disinformation engagement by far"],
  },
  rathje2021: {
    auteurs: "Rathje, Van Bavel, van der Linden", titre: "Out-group animosity drives engagement on social media", revue: "PNAS 118", annee: 2021,
    doi: "10.1073/pnas.2024292118",
    relu: ["posts about the political out-group were shared or retweeted about twice as often as posts about the in-group"],
  },
};
