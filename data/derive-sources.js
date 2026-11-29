// Sources de l'article sur la dérive gauche-droite (design gate drift-r2 à r4).
export const SOURCES_DERIVE = {
  parlgov: { editeur: "Döring, Manow, ParlGov", titre: "Parliaments and governments database, Release 2024", date: "12 août 2024", url: "https://doi.org/10.7910/DVN/2VZ5ZC", licence: "CC0 1.0" },
  parlgovCodebook: { editeur: "ParlGov", titre: "Codebook, « Party positions »", date: "4 novembre 2023", url: "https://www.parlgov.org/data/codebook.pdf" },
  interieur2024: { editeur: "Ministère de l'Intérieur", titre: "Élections législatives des 30 juin et 7 juillet 2024, résultats définitifs du 1er tour", date: "10 juillet 2024", url: "https://www.data.gouv.fr/datasets/6682d0c255dcda5df20b1d90", licence: "Licence ouverte 2.0" },
  europeennes2024: { editeur: "Ministère de l'Intérieur", titre: "Résultats des élections européennes du 9 juin 2024", date: "13 juin 2024", url: "https://www.data.gouv.fr/datasets/666b1337471f4fe2f19f2573", licence: "Licence ouverte 2.0" },
  europeennes2019: { editeur: "Ministère de l'Intérieur", titre: "Résultats des élections européennes 2019", date: "31 mai 2019", url: "https://www.data.gouv.fr/datasets/5ceba293634f411427c7d613", licence: "Licence ouverte" },
  interieur2022: { editeur: "Ministère de l'Intérieur", titre: "Élections législatives des 12 et 19 juin 2022, résultats définitifs du premier tour", date: "14 juin 2022", url: "https://www.data.gouv.fr/datasets/62a8c3f92b3b572a67d307f4" },
  interieur2017: { editeur: "Ministère de l'Intérieur", titre: "Élections législatives des 11 et 18 juin 2017, résultats du 1er tour", date: "13 juin 2017", url: "https://www.data.gouv.fr/datasets/593e3fd588ee38328ca16cc0", licence: "Licence ouverte" },
  cow: { editeur: "Caughey, O'Grady, Warshaw", titre: "Policy Ideology in European Mass Publics, 1981-2016, American Political Science Review 113(3), 674-693", date: "2019", url: "https://doi.org/10.1017/S0003055419000157" },
  cowReplication: { editeur: "Caughey, O'Grady, Warshaw", titre: "Replication Data for: Policy Ideology in European Mass Publics", date: "18 avril 2019", url: "https://doi.org/10.7910/DVN/H9XGEB", licence: "CC0 1.0" },
  kimFording: { editeur: "Kim, Fording", titre: "Voter Ideology in Western Democracies, 1946-1989, European Journal of Political Research 33(1), 73-97", date: "1998", url: "https://doi.org/10.1111/1475-6765.00376" },
  mcdonaldBudge: { editeur: "McDonald, Budge", titre: "Elections, Parties, Democracy: Conferring the Median Mandate, Oxford University Press", date: "2005", url: "https://doi.org/10.1093/0199286728.001.0001" },
  warwickZakharova: { editeur: "Warwick, Zakharova", titre: "Measuring the Median: The Risks of Inferring Beliefs from Votes, British Journal of Political Science 43(1), 157-175", date: "2013", url: "https://doi.org/10.1017/S0007123412000269" },
  benoitLaver: { editeur: "Benoit, Laver, Mikhaylov", titre: "Treating Words as Data with Error, American Journal of Political Science 53(2), 495-513", date: "2009", url: "https://doi.org/10.1111/j.1540-5907.2009.00383.x" },
  neweyWest: { editeur: "Newey, West", titre: "A Simple, Positive Semi-definite, Heteroskedasticity and Autocorrelation Consistent Covariance Matrix, Econometrica 55(3), 703-708", date: "1987", url: "https://doi.org/10.2307/1913610" },
  kvb: { editeur: "Kiefer, Vogelsang, Bunzel", titre: "Simple Robust Testing of Regression Hypotheses, Econometrica 68(3), 695-714", date: "2000", url: "https://doi.org/10.1111/1468-0262.00128" },
  kvNote: { editeur: "Kiefer, Vogelsang", titre: "Heteroskedasticity-Autocorrelation Robust Standard Errors Using the Bartlett Kernel Without Truncation, Econometrica 70(5), 2093-2095, table I", date: "2002", url: "https://doi.org/10.1111/1468-0262.00366" },
  bunzelVogelsang: { editeur: "Bunzel, Vogelsang", titre: "Powerful Trend Function Tests That Are Robust to Strong Serial Correlation, Journal of Business & Economic Statistics 23(4), 381-394", date: "2005", url: "https://doi.org/10.1198/073500104000000622" },
  nickell: { editeur: "Nickell", titre: "Biases in Dynamic Models with Fixed Effects, Econometrica 49(6), 1417-1426", date: "1981", url: "https://doi.org/10.2307/1911408" },
  efronTibshirani: { editeur: "Efron, Tibshirani", titre: "An Introduction to the Bootstrap, Chapman & Hall, chapitre 16", date: "1993", url: "https://doi.org/10.1201/9780429246593" },
  wlezien: { editeur: "Wlezien", titre: "The Public as Thermostat: Dynamics of Preferences for Spending, American Journal of Political Science 39(4), 981-1000", date: "1995", url: "https://doi.org/10.2307/2111666" },
  meadows: { editeur: "Meadows", titre: "Thinking in Systems: A Primer, Chelsea Green, chapitre 5 « System Traps... and Opportunities », section « Drift to Low Performance »", date: "2008", url: "https://openlibrary.org/books/OL26445570M" },
  tiberj: { editeur: "Tiberj", titre: "La droitisation française. Mythe et réalités, PUF", date: "2024", url: "https://openlibrary.org/books/OL61427438M" },
  manifestoR: { editeur: "Lewandowski, Merz, Regel, Lehmann", titre: "manifestoR 1.6.1, fonction median_voter_single (CRAN)", date: "2024", url: "https://cran.r-project.org/src/contrib/Archive/manifestoR/manifestoR_1.6.1.tar.gz" },
};

// Valeurs critiques publiées du t de Bartlett à M = T, modèle de moyenne (Kiefer et Vogelsang, table I,
// ligne 1 d'Abadir et Paruolo 1997 divisée par √2) : la cible du contrôle R6.
export const KV_TABLE_I = { source: "kvNote", quantiles: { 0.9: 2.74, 0.95: 3.764, 0.975: 4.771, 0.99: 6.09 } };
