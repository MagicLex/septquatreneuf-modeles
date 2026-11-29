// Rattachement financier des députés par groupe (Assemblée nationale) et écrit data/rattachements.js.
// node scripts/rattachements.js [année]   (année des déclarations, 2027 par défaut)
// Le site et les tests ne lisent que le module écrit : relancer ce script change la liste des partis comparés.
// Requiert unzip (l'open data de l'Assemblée est un zip de fichiers JSON).

import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ANNEE = Number(process.argv[2] ?? 2027);
const LISTE = `https://www2.assemblee-nationale.fr/deputes/liste/partis-politiques?annee=${ANNEE}`;
const AMO = "https://data.assemblee-nationale.fr/static/openData/repository/17/amo/deputes_actifs_mandats_actifs_organes/AMO10_deputes_actifs_mandats_actifs_organes.json.zip";
const NAVIGATEUR = { "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/158.0 Safari/537.36" };

const decode = (s) => s.replace(/&#0?39;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim();

const r = await fetch(LISTE, { headers: NAVIGATEUR });
if (!r.ok) throw new Error(`${LISTE} : HTTP ${r.status}`);
const html = await r.text();
const titre = decode(html.match(/Déclarations pour l&#0?39;année \d{4}, parvenues en [a-zéû]+ \d{4}/)?.[0] ?? "");
if (!titre.includes(String(ANNEE))) throw new Error(`liste ${ANNEE} : en-tête introuvable`);
const declare = {};
// Une ligne par député : nom, groupe, parti. Un député sans déclaration a une troisième cellule vide.
for (const ligne of html.split("<tr>").slice(1).map((r) => r.split("</tr>")[0])) {
  const pa = ligne.match(/OMC_(PA\d+)/)?.[1];
  const cellules = [...ligne.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((m) => decode(m[1].replace(/<[^>]*>/g, "")));
  if (pa && cellules.length === 3 && cellules[2]) declare[pa] = cellules[2];
}

const dossier = mkdtempSync(join(tmpdir(), "rattachements-"));
try {
  const zip = join(dossier, "amo.zip");
  const a = await fetch(AMO);
  if (!a.ok) throw new Error(`${AMO} : HTTP ${a.status}`);
  writeFileSync(zip, Buffer.from(await a.arrayBuffer()));
  execFileSync("unzip", ["-q", zip, "-d", dossier]);
  const lire = (f) => JSON.parse(readFileSync(f, "utf8"));
  const organes = {};
  for (const f of readdirSync(join(dossier, "json/organe"))) {
    const o = lire(join(dossier, "json/organe", f)).organe;
    if (o.codeType === "GP" && o.legislature === "17") organes[o.uid] = o.libelleAbrev;
  }
  const groupes = {};
  for (const f of readdirSync(join(dossier, "json/acteur"))) {
    const acteur = lire(join(dossier, "json/acteur", f)).acteur;
    const mandats = [acteur.mandats.mandat].flat();
    const gp = mandats.find((m) => m.typeOrgane === "GP" && m.legislature === "17" && !m.dateFin);
    if (!gp) continue;
    const sigle = organes[gp.organes.organeRef];
    const g = (groupes[sigle] ??= { membres: 0, rattachements: {} });
    g.membres += 1;
    const parti = declare[acteur.uid["#text"]] ?? "Aucune déclaration";
    g.rattachements[parti] = (g.rattachements[parti] ?? 0) + 1;
  }
  const sortie = {
    annee: ANNEE,
    titre,
    url: LISTE,
    openData: AMO,
    lu: new Date().toISOString().slice(0, 10),
    groupes,
  };
  const entete = "// Écrit par scripts/rattachements.js depuis la liste de l'Assemblée nationale et son open data. Ne pas modifier à la main.\n";
  writeFileSync(new URL("../data/rattachements.js", import.meta.url), `${entete}export const RATTACHEMENTS = ${JSON.stringify(sortie, null, 2)};\n`);
  for (const [s, g] of Object.entries(groupes)) {
    const [haut, n] = Object.entries(g.rattachements).filter(([p]) => p !== "Aucune déclaration").sort((x, y) => y[1] - x[1])[0];
    console.log(`${s} ${g.membres} ${haut} ${n}`);
  }
} finally {
  rmSync(dossier, { recursive: true });
}
