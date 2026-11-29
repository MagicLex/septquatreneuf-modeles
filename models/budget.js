// Modèle 5 : la France ramenée à un budget de 1 000 € de dépenses par mois.
// Chaque fonction garde sa part réelle de la dépense publique de l'année COFOG. Les recettes
// gardent leur rapport aux dépenses de la même année, en Md€ (Insee, tableau 3.201).

import { FRANCE } from "../data/programmes.js";
import { COFOG_2024, THEMES, TRANSVERSAUX, DEPENSES_FISCALES } from "../data/themes.js";
import { APU } from "../data/apu-series.js";
import { COFOG } from "../data/cofog-series.js";

export const SUR = 1000;

// Fonctions de dépense en euros sur 1 000, les plus petites regroupées en « Autres ».
export function parts(garder = 5, f = FRANCE) {
  const tri = [...f.fonctions].sort((a, b) => b.md - a.md);
  const total = tri.reduce((s, x) => s + x.md, 0);
  const euros = (md) => (md / total) * SUR;
  const tete = tri.slice(0, garder).map((x) => ({ ...x, euros: euros(x.md) }));
  const queue = tri.slice(garder);
  if (!queue.length) return tete;
  const md = queue.reduce((s, x) => s + x.md, 0);
  return [...tete, { nom: "Autres", detail: queue.map((x) => x.nom.toLowerCase()).join(", "), md, euros: euros(md) }];
}

export function recettes(f = FRANCE) {
  return (f.recettesPubliquesMd / f.depensesPubliquesMd) * SUR;
}

// Première année des tableaux COFOG de l'Insee en base 2020 (3.301) : la série des recettes part de là.
export const DEBUT_SERIE = 1995;

// Recettes pour 1 000 € de dépense publique, chaque année de DEBUT_SERIE à la dernière publiée.
export function recettesParAn(debut = DEBUT_SERIE, a = APU) {
  return Object.keys(a.depenses).map(Number).filter((an) => an >= debut).map((an) => ({ annee: an, depensesMd: a.depenses[an], recettesMd: a.recettes[an], euros: (a.recettes[an] / a.depenses[an]) * SUR }));
}

// Milliards par an → euros par mois sur le budget de 1 000 €.
export function versMois(md, f = FRANCE) {
  return (md / f.depensesPubliquesMd) * SUR;
}

// Les arrondis de l'Insee font différer la somme des groupes du total publié d'un million d'euros :
// les euros sur 1 000 sont calculés sur la somme des groupes, comme parts() sur la somme des fonctions.
const eurosCofog = (c) => {
  const somme = Object.values(c.groupes).reduce((s, x) => s + x, 0);
  return (md) => (md / somme) * SUR;
};

// Un montant en Md€ ramené au budget de 1 000 €, sur la même base que les thèmes.
export const eurosSur1000 = (md, c = COFOG_2024) => eurosCofog(c)(md);

// Thèmes politiques en euros sur 1 000, du plus gros au plus petit.
// Chaque groupe COFOG est dans un seul thème : les thèmes font 1 000 €.
export function themes(c = COFOG_2024, liste = THEMES) {
  const euros = eurosCofog(c);
  return liste
    .map((t) => {
      const md = t.groupes.reduce((s, g) => s + c.groupes[g], 0);
      return { ...t, md, euros: euros(md), debat: t.debat.map((d) => ({ ...d, euros: euros(d.md) })) };
    })
    .sort((a, b) => b.md - a.md);
}

// Postes transversaux, déjà comptés dans le total : en euros sur 1 000, jamais ajoutés.
export function transversaux(c = COFOG_2024, liste = TRANSVERSAUX) {
  const euros = eurosCofog(c);
  return liste.map((t) => ({
    ...t,
    euros: euros(t.md),
    ...(t.large && { large: { ...t.large, euros: euros(t.large.md) } }),
    ...(t.perimetres && { perimetres: t.perimetres.map((p) => ({ ...p, euros: euros(p.md) })) }),
  }));
}

// Dépenses fiscales : recettes non perçues, montrées à côté des 1 000 € de dépense.
export function depensesFiscales(c = COFOG_2024, d = DEPENSES_FISCALES) {
  return { ...d, euros: eurosCofog(c)(d.md) };
}

// Un thème en euros sur 1 000 € de dépense publique, chaque année de DEBUT_SERIE à la dernière publiée,
// sur la somme des groupes de l'année, la même base que themes() : l'année COFOG_2024 donne le même chiffre.
export function themeParAn(nom, debut = DEBUT_SERIE, serie = COFOG) {
  return Object.values(serie.annees).filter((c) => c.annee >= debut).map((c) => {
    const t = themes(c).find((x) => x.nom === nom);
    if (!t) throw new Error(`thème « ${nom} » absent`);
    return { annee: c.annee, md: t.md, euros: t.euros };
  });
}

// Le thème Vieillesse et survivants, sa part de pensions (DREES) et ce qui n'est pas des pensions, en euros sur 1 000 €.
export function vieillesse(c = COFOG_2024, liste = THEMES) {
  const t = themes(c, liste).find((x) => x.nom === "Vieillesse et survivants");
  const euros = eurosCofog(c);
  const pensions = { ...t.pensions, euros: euros(t.pensions.md) };
  const horsPensions = t.horsPensions.map((x) => ({ ...x, euros: euros(x.md) }));
  const resteMd = t.md - pensions.md;
  return { ...t, pensions, horsPensions, reste: { md: resteMd, euros: euros(resteMd) } };
}

// Euros sur 1 000 en cases de 10 € : arrondi au plus fort reste, pour que la grille de 100 tombe juste.
export function casesGaufre(euros) {
  const brut = euros.map((e) => e / 10), cases = brut.map(Math.floor);
  const ordre = brut.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  const manque = 100 - cases.reduce((t, c) => t + c, 0);
  for (let k = 0; k < manque; k++) cases[ordre[k][1]]++;
  return cases;
}
