// Les États amplifient-ils des contenus clivants pour polariser ? Décompte sur les rapports VIGINUM
// retenus par la règle d'inclusion (data/desinfo.js), citations dans data/desinfo-rapports.json.
//
// Une opération est comptée une fois, sous le nom de ALIAS, quel que soit le nombre de rapports qui
// la citent. Sa classe d'acteur est la plus forte que lui donne un rapport (État, puis lié à un
// État, puis privé) ; chaque formulation reste affichée. Elle vise à polariser si un rapport le dit
// d'elle en propres termes (polariser, clivant, diviser, fracture) ; une phrase qui couvre tout un
// rapport est comptée à part. Les citations sur l'effet (champ effet) sont publiées telles quelles :
// le décompte ne les classe pas.

import { readFileSync } from "node:fs";
import { ALIAS, INCLUSION, EXCLUS, PAYS } from "../data/desinfo.js";

export const RAPPORTS = JSON.parse(readFileSync(new URL("../data/desinfo-rapports.json", import.meta.url)));
const RANG = { "État": 2, "lié à un État": 1, "privé": 0 };

export function operations() {
  const ops = new Map();
  for (const r of RAPPORTS) {
    for (const o of r.operations) {
      if (!(o.nom in ALIAS)) throw new Error(`opération sans alias : ${o.nom}`);
      const nom = ALIAS[o.nom];
      if (nom === null) continue;
      if (!ops.has(nom)) ops.set(nom, { nom, mentions: [] });
      ops.get(nom).mentions.push({ rapport: r.cle, date: r.date, ...o });
    }
  }
  return [...ops.values()].map((op) => {
    const m = op.mentions;
    const classe = m.reduce((a, x) => (RANG[x.classe] > RANG[a] ? x.classe : a), "privé");
    return {
      ...op,
      premier: m.map((x) => x.date).sort()[0],
      classe,
      pays: PAYS[op.nom],
      etatique: classe !== "privé",
      polarisation: m.some((x) => x.polarisation),
      polarisationRapport: !m.some((x) => x.polarisation) && m.some((x) => x.polarisationRapport),
      portee: m.flatMap((x) => x.portee.map((c) => ({ ...c, rapport: x.rapport }))),
      effetDecrit: m.some((x) => x.effet.length > 0),
    };
  }).sort((a, b) => a.premier.localeCompare(b.premier) || a.nom.localeCompare(b.nom));
}

export function nonNommees() {
  return RAPPORTS.flatMap((r) => r.operations.filter((o) => ALIAS[o.nom] === null).map((o) => ({ rapport: r.cle, ...o })));
}

export function verdict() {
  const ops = operations();
  const etat = ops.filter((o) => o.etatique);
  return {
    rapports: RAPPORTS.length,
    exclus: EXCLUS.length,
    periode: [INCLUSION.debut, INCLUSION.fin],
    operations: ops.length,
    etatiques: etat.length,
    privees: ops.length - etat.length,
    etatiquesPolarisation: etat.filter((o) => o.polarisation).length,
    etatiquesPolarisationRapport: etat.filter((o) => o.polarisationRapport).length,
    parPays: Object.fromEntries([...new Set(etat.map((o) => o.pays))].map((p) => [p, etat.filter((o) => o.pays === p).length])),
    nonNommees: nonNommees().length,
  };
}
