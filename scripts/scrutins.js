// Télécharge les scrutins de l'Assemblée nationale (open data) et écrit data/scrutins.js : décompte par groupe.
// node scripts/scrutins.js
// Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.
// Requiert unzip (les archives de l'Assemblée sont des zip de fichiers JSON).

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DEPOT = "https://data.assemblee-nationale.fr/static/openData/repository";
const ARCHIVES = {
  scrutins16: `${DEPOT}/16/loi/scrutins/Scrutins.json.zip`,
  scrutins17: `${DEPOT}/17/loi/scrutins/Scrutins.json.zip`,
  organes: `${DEPOT}/17/amo/tous_acteurs_mandats_organes_xi_legislature/AMO30_tous_acteurs_tous_mandats_tous_organes_historique.json.zip`,
};

// Scrutins retenus pour les positions des partis (data/partis.js), par législature et numéro.
export const RETENUS = [
  { legislature: 16, numero: 3461, sujet: "ukraine" },
  { legislature: 17, numero: 217, sujet: "retraites" },
  { legislature: 17, numero: 881, sujet: "patrimoine" },
  { legislature: 17, numero: 988, sujet: "ukraine" },
  { legislature: 17, numero: 2257, sujet: "retraites" },
  { legislature: 17, numero: 3684, sujet: "retraites" },
];

const dossier = mkdtempSync(join(tmpdir(), "scrutins-"));
try {
  const zip = {};
  for (const [k, url] of Object.entries(ARCHIVES)) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${url} : HTTP ${r.status}`);
    zip[k] = join(dossier, `${k}.zip`);
    writeFileSync(zip[k], Buffer.from(await r.arrayBuffer()));
  }
  const lire = (archive, fichier) => JSON.parse(execFileSync("unzip", ["-p", archive, fichier], { maxBuffer: 1 << 26 }).toString());

  const groupes = {};
  const scrutins = RETENUS.map(({ legislature, numero, sujet }) => {
    const s = lire(zip[`scrutins${legislature}`], `json/VTANR5L${legislature}V${numero}.json`).scrutin;
    const parGroupe = {};
    for (const g of s.ventilationVotes.organe.groupes.groupe) {
      if (!groupes[g.organeRef]) {
        const o = lire(zip.organes, `json/organe/${g.organeRef}.json`).organe;
        groupes[g.organeRef] = { sigle: o.libelleAbrev, libelle: o.libelle };
      }
      const d = g.vote.decompteVoix;
      parGroupe[groupes[g.organeRef].sigle] = { membres: +g.nombreMembresGroupe, pour: +d.pour, contre: +d.contre, abstention: +d.abstentions };
    }
    const t = s.syntheseVote.decompte;
    return {
      legislature,
      numero,
      sujet,
      date: s.dateScrutin,
      titre: `L'Assemblée nationale a ${s.sort.code} ${s.titre}`,
      url: `https://www.assemblee-nationale.fr/dyn/${legislature}/scrutins/${numero}`,
      total: { pour: +t.pour, contre: +t.contre, abstention: +t.abstentions },
      parGroupe,
    };
  });

  const entete = `// Écrit par scripts/scrutins.js depuis l'open data de l'Assemblée nationale, le ${new Date().toISOString().slice(0, 10)}. Ne pas modifier à la main.\n`;
  writeFileSync(new URL("../data/scrutins.js", import.meta.url), `${entete}export const SCRUTINS = ${JSON.stringify(scrutins, null, 2)};\n`);
  console.log(scrutins.map((s) => `${s.legislature}/${s.numero} ${s.date} ${Object.keys(s.parGroupe).length} groupes`).join("\n"));
} finally {
  rmSync(dossier, { recursive: true });
}
