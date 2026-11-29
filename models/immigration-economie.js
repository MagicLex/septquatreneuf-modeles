// Effets économiques mesurés de l'immigration : lecture des résultats publiés, sans aucun parti.
//   part(monde, a) = migrants internationaux / population mondiale (ONU, tableau 3), en %
//   écart(t)       = contribution nette des immigrés − contribution nette des natifs, en % du PIB (CEPII, tableau 4)
//   réponse(h)     = effet d'un entrant de plus pour 1 000 habitants à l'horizon h (d'Albis et al., tableau 1)

import { MIGRANTS_MONDE, CEPII_T4, DALBIS2018, TRAVAIL } from "../data/immigration-economie.js";

export function migrants(m = MIGRANTS_MONDE) {
  const serie = m.annees.map((annee, i) => ({ annee, monde: m.monde[i], france: m.france[i] }));
  const [d, f] = [serie[0], serie.at(-1)];
  return { serie, debut: d, fin: f, hausseMonde: f.monde - d.monde, hausseFrance: f.france - d.france, effectifs: m.effectifs };
}

export function contributions(c = CEPII_T4) {
  const annees = c.annees.map((annee, i) => ({ annee, immigres: c.immigres.pib[i], natifs: c.natifs.pib[i], solde: c.soldePrimaire.pib[i], immigresMd2005: c.immigres.md2005[i] }));
  const v = c.immigres.pib;
  return { annees, bas: Math.min(...v), haut: Math.max(...v), negatives: v.filter((x) => x < 0).length, n: v.length };
}

// Réponses publiées d'un choc, par variable ; « fourchette » : plus petite et plus grande réponse significative sur les horizons 0 à 2.
export function reponses(choc = "migrants", d = DALBIS2018) {
  const r = d[choc];
  return Object.fromEntries(Object.entries(r).map(([k, x]) => {
    const sig = x.v.map((v, i) => ({ h: d.annees[i], v, sig: !!x.sig[i] }));
    const court = sig.filter((p) => p.h <= 2 && p.sig).map((p) => p.v);
    return [k, { points: sig, fourchette: court.length ? [Math.min(...court), Math.max(...court)] : null }];
  }));
}

const nb = (x, d = 1) => x.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Salaires et emploi : une phrase par étude, du résultat publié, et le résumé de tête.
export function travail(t = TRAVAIL) {
  const [h, e, o] = ["hunt1992", "edo2020", "ortegaVerdugo2014"].map((k) => t.find((x) => x.source === k));
  const lignes = [
    { ...h, effet: `Chômage des autres actifs en ${h.chomageAnnee} : +${nb(h.chomage)} point au plus ; salaires annuels moyens en ${h.salaireAnnee} : jusqu'à ${nb(h.salaire)} %. Les rapatriés font ${nb(h.part)} % des actifs en ${h.partAnnee}.` },
    { ...e, effet: `Salaires en baisse de ${e.baisse[0]} à ${e.baisse[1]}, revenus à leur niveau d'avant en ${e.retour}, pour les plus et les moins diplômés.` },
    { ...o, effet: `+10 points de part d'immigrés dans une cellule : salaires des natifs +${nb(o.salaire.pour10)} % (coefficient ${nb(o.salaire.coef, 2)}, erreur type ${nb(o.salaire.se, 3)}). Par région, l'effet sur les salaires n'est pas significatif (${nb(o.regionalIV.coef, 3)}, erreur type ${nb(o.regionalIV.se, 2)}). Les auteurs attribuent en partie le signe positif aux limites du modèle utilisé.` },
  ];
  return {
    lignes,
    resume: `après l'arrivée des rapatriés d'Algérie en ${h.annee}, le chômage des autres actifs augmente de ${nb(h.chomage)} point au plus et les salaires baissent de ${nb(-h.salaire)} % au plus (Hunt) ; les salaires reviennent à leur niveau d'avant en ${e.retour} (Edo).`,
    texte: `Ils font ${nb(h.part)} % des actifs en ${h.partAnnee}. Jennifer Hunt mesure, au plus, +${nb(h.chomage)} point de chômage pour les autres actifs et jusqu'à ${nb(h.salaire)} % sur les salaires annuels moyens. Anthony Edo trouve une baisse des salaires de ${e.baisse[0]} à ${e.baisse[1]}, puis un retour à leur niveau d'avant en ${e.retour}. Sur les recensements de ${o.periode[0]} à ${o.periode[1]}, Javier Ortega et Grégory Verdugo trouvent un effet positif sur les salaires des natifs, qu'ils attribuent en partie aux limites du modèle, et aucun effet significatif par région.`,
    verdict: `Après l'arrivée des rapatriés de ${h.annee}, le chômage des autres actifs augmente de ${nb(h.chomage)} point au plus, et les salaires reviennent à leur niveau d'avant en ${e.retour}.`,
  };
}
