// Partis d'aujourd'hui : qui est comparé, sur quel texte, et quand un total est chiffré (docs/PHILOSOPHY.md).
// Les données sont dans data/partis.js ; aucune règle ici ne dépend d'un parti nommé.

// Entrées de la liste qui ne sont pas un parti : elles comptent parmi les membres, jamais comme parti du groupe.
export const HORS_PARTI = ["Aucune déclaration", "Non rattaché(s)"];

// Un groupe est tenu par l'entrée qu'au moins la moitié de ses membres déclarent comme rattachement financier.
// À égalité entre deux entrées, le groupe n'est tenu par aucune.
export function entreeDuGroupe(rattachements) {
  const membres = Object.values(rattachements).reduce((t, n) => t + n, 0);
  const tries = Object.entries(rattachements).filter(([p]) => !HORS_PARTI.includes(p)).sort((a, b) => b[1] - a[1]);
  if (!tries.length || 2 * tries[0][1] < membres) return null;
  if (tries[1] && tries[1][1] === tries[0][1]) return null;
  return tries[0][0];
}

// Partis comparés : un parti entre par le groupe que tient son entrée. Une entrée qui tient deux groupes ou plus
// est partagée : chaque groupe entre alors par le seul parti dont la page nomme ce groupe (partage), sinon par aucun.
export function partisCompares(partis, groupes) {
  const tenus = Object.fromEntries(Object.entries(groupes).map(([g, x]) => [g, entreeDuGroupe(x.rattachements)]));
  const partagee = (e) => Object.values(tenus).filter((x) => x === e).length > 1;
  return partis.filter((p) => {
    if (tenus[p.groupe] !== p.entree) return false;
    if (!partagee(p.entree)) return true;
    return partis.filter((q) => q.groupe === p.groupe && q.partage).length === 1 && Boolean(p.partage);
  });
}

// Part des membres du groupe rattachés à l'entrée qui le tient : la marge que la page affiche.
export function marge(groupe) {
  const membres = Object.values(groupe.rattachements).reduce((t, n) => t + n, 0);
  const e = entreeDuGroupe(groupe.rattachements);
  return e ? { entree: e, rattaches: groupe.rattachements[e], membres } : null;
}

// Contre-budget complet : un document du parti qui donne, pour l'année débattue, ses mesures de dépense
// et de recette avec leurs montants.
export const contreBudgetComplet = (t, annee) => t.type === "contreBudget" && t.anneeBudget === annee && t.depensesChiffrees === true && t.recettesChiffrees === true;

// Un texte de programme est publié par le parti, par son candidat déclaré (déclaration de candidature et page qui lie
// le candidat au parti, lues à leur source), ou par le groupe que le parti tient à l'Assemblée.
export function editeurValide(t, parti, { candidats = {}, groupe } = {}) {
  if (t.editeur === "parti") return true;
  if (t.editeur === "candidat") return Boolean(candidats[parti]?.citation && candidats[parti]?.designation);
  return t.editeur === `groupe:${groupe}`;
}

// Texte de programme : la plateforme 2027, sinon le contre-budget complet de l'année débattue.
export function texteProgramme(parti, textes, annee, contexte) {
  const siens = textes.filter((t) => t.parti === parti && !t.exclu && editeurValide(t, parti, contexte));
  const recent = (a, b) => b.date.localeCompare(a.date);
  return siens.filter((t) => t.type === "plateforme").sort(recent)[0] ?? siens.filter((t) => contreBudgetComplet(t, annee)).sort(recent)[0] ?? null;
}

// Un total n'est chiffré que pour un parti qui a un texte de programme, sur une seule année pour tous.
export const ANNEE_CHIFFRAGE = 2027;

export function total(parti, textes, lignes, annee, contexte) {
  const texte = texteProgramme(parti, textes, annee, contexte);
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

// Pages des partis : une par parti comparé, dans l'ordre d'affichage, au chemin parti-<slug>.html.
export const pagesPartis = (partis, groupes) => ordre(partisCompares(partis, groupes)).map((p) => ({ court: p.court, slug: p.slug, chemin: `parti-${p.slug}.html` }));
