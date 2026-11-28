// Fiche Montaigne sur la TVA à 5,5 % sur l'énergie (RN) : dépense et TVA d'un ménage moyen, par an.
// Montaigne ne publie pas de gain par foyer ; ces chiffres servent à la comparaison du principe 9.
export const SOURCES_TVA_MENAGE = {
  montaigneTva: {
    titre: "Institut Montaigne, Législatives 2024, RN : baisser la TVA de 20 % à 5,5 % pour les carburants, l'électricité, le gaz et le fioul domestique (dépense moyenne des ménages et TVA payée)",
    url: "https://www.institutmontaigne.org/legislatives-2024/rassemblement-national/baisser-la-tva-de-20-a-55-pour-les-carburants-lelectricite-le-gaz-et-le-fioul-domestique",
  },
};

export const MONTAIGNE_TVA_MENAGE = { source: "montaigneTva", carburantAn: 1808, logementAn: 1744, tvaCarburantAn: 253, tvaLogementAn: 278 };
