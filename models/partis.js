// Partis d'aujourd'hui : qui est comparé, sur quel texte, et quand un total est chiffré (docs/PHILOSOPHY.md).
// Les données sont dans data/partis.js ; aucune règle ici ne dépend d'un parti nommé.

// Un groupe de l'Assemblée est tenu par un parti quand au moins la moitié de ses membres déclarent ce parti
// comme rattachement financier. À égalité entre deux partis à la moitié chacun, le groupe n'est tenu par aucun.
export function partiDuGroupe(rattachements) {
  const membres = Object.values(rattachements).reduce((t, n) => t + n, 0);
  const tries = Object.entries(rattachements).sort((a, b) => b[1] - a[1]);
  if (!tries.length || 2 * tries[0][1] < membres) return null;
  if (tries[1] && tries[1][1] === tries[0][1]) return null;
  return tries[0][0];
}

// Contre-budget complet : un document du parti qui donne, pour l'année débattue, ses mesures de dépense
// et de recette avec leurs montants.
export const contreBudgetComplet = (t) => t.type === "contreBudget" && t.depensesChiffrees === true && t.recettesChiffrees === true;

// Texte de programme : la plateforme 2027, sinon le contre-budget complet de l'année débattue.
export function texteProgramme(parti, textes) {
  const siens = textes.filter((t) => t.parti === parti && !t.exclu);
  const recent = (a, b) => b.date.localeCompare(a.date);
  return siens.filter((t) => t.type === "plateforme").sort(recent)[0] ?? siens.filter(contreBudgetComplet).sort(recent)[0] ?? null;
}

// Un total n'est chiffré que pour un parti qui a un texte de programme, sur une seule année pour tous.
export const ANNEE_CHIFFRAGE = 2027;

export function total(parti, textes, lignes) {
  const texte = texteProgramme(parti, textes);
  if (!texte) return null;
  const chiffrees = lignes.filter((l) => l.md != null);
  return {
    texte: texte.id,
    annee: ANNEE_CHIFFRAGE,
    md: chiffrees.reduce((t, l) => t + l.md, 0),
    // Mesure qu'aucun modèle ne chiffre et pour laquelle Montaigne n'a pas de chiffre : affichée « hors » à côté du total.
    hors: lignes.filter((l) => l.md == null).map((l) => l.mesure),
  };
}

// Ordre d'affichage : le parti de la page d'abord, sinon l'ordre alphabétique du nom court.
export const ordre = (partis, premier) => [...partis].sort((a, b) => (b.court === premier) - (a.court === premier) || a.court.localeCompare(b.court, "fr"));
