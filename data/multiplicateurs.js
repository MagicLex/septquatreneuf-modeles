// Fourchettes de multiplicateurs budgétaires, CBO février 2015, tableau 3.
// Le CBO les a estimées avec des taux directeurs bloqués près de zéro : la banque
// centrale ne freinait pas la relance. Le modèle Monte-Carlo les atténue pour cela.

export const MULTIPLICATEURS = {
  achatsPublics: { label: "Achats et emplois publics", bas: 0.5, haut: 2.5, cbo: "Purchases of Goods and Services by the Federal Government" },
  transferts: { label: "Transferts aux ménages", bas: 0.4, haut: 2.1, cbo: "Transfer Payments to Individuals" },
  baisseImpotsMenages: { label: "Impôts des ménages modestes et moyens", bas: 0.3, haut: 1.5, cbo: "Two-Year Tax Cuts for Lower- and Middle-Income People" },
  hautsRevenus: { label: "Impôts des hauts revenus", bas: 0.1, haut: 0.6, cbo: "One-Year Tax Cut for Higher-Income People" },
  entreprises: { label: "Impôts des entreprises", bas: 0, haut: 0.4, cbo: "Corporate Tax Provisions Primarily Affecting Cash Flow" },
  // Pas de ligne CBO : postes « autres » au contenu mêlé. Hypothèse 749.
  panache: { label: "Mesures diverses (panaché)", bas: 0.3, haut: 1.5, cbo: null },
};
