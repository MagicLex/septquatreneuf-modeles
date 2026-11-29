// Télécharge le tableau Insee 3.301 (dépenses des administrations publiques par fonction COFOG) et écrit data/cofog-series.js.
// node scripts/series-cofog.js
// Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.

import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PAGE = "https://www.insee.fr/fr/statistiques/8574707";
const URL_XLSX = "https://www.insee.fr/fr/statistiques/fichier/8574707/T_3301.xlsx";

const r = await fetch(URL_XLSX, { headers: { "User-Agent": "Mozilla/5.0" } });
if (!r.ok) throw new Error(`${URL_XLSX} : ${r.status}`);
const tmp = mkdtempSync(join(tmpdir(), "749-cofog-"));
const f = join(tmp, "T_3301.xlsx");
writeFileSync(f, Buffer.from(await r.arrayBuffer()));
const lire = (membre) => execFileSync("unzip", ["-p", f, membre], { encoding: "utf8", maxBuffer: 1 << 26 });
const xmlChaines = lire("xl/sharedStrings.xml");
// La feuille de données est trouvée par son nom, via les relations du classeur : l'ordre des onglets ne suit pas les fichiers.
const rid = lire("xl/workbook.xml").match(/<sheet name="T_3301"[^>]*r:id="([^"]+)"/)[1];
const cible = lire("xl/_rels/workbook.xml.rels").match(new RegExp(`Id="${rid}"[^>]*Target="([^"]+)"|Target="([^"]+)"[^>]*Id="${rid}"`)).slice(1).find(Boolean);
const xmlFeuille = lire(`xl/${cible.replace(/^\/?xl\//, "")}`);
rmSync(tmp, { recursive: true });

const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&apos;/g, "'").replace(/&quot;/g, '"');
const chaines = [...xmlChaines.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => decode(m[1]));
const colonne = (lettres) => [...lettres].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
// Les cellules vides n'ont pas de <v> : chaque valeur est placée à sa colonne, pas à son rang.
const lignes = [...xmlFeuille.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((m) => {
  const l = [];
  for (const [, col, attr, v] of m[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>(?:<f>[\s\S]*?<\/f>)?<v>([^<]*)<\/v>/g)) l[colonne(col)] = attr.includes('t="s"') ? chaines[Number(v)] : Number(v);
  return l;
});

const titre = lignes[0][0];
const entete = lignes.find((l) => l.includes("Annuel"));
const debut = entete.indexOf("Annuel") + 1;
const annees = entete.slice(debut).map(Number);
if (!annees.length || !annees.every(Number.isInteger)) throw new Error("en-tête des années illisible");
const valeurs = (l) => {
  if (annees.some((_, i) => typeof l[debut + i] !== "number")) throw new Error(`ligne ${l[2]} incomplète`);
  return annees.map((_, i) => l[debut + i]);
};
// STO : opération comptable. OTE = total des dépenses, D3 = subventions ; la colonne 2 porte le code COFOG.
const ligne = (sto, code) => {
  const l = lignes.find((x) => x[0] === sto && x[2] === code);
  if (!l) throw new Error(`ligne ${sto} ${code} absente`);
  return valeurs(l);
};
const codes = lignes.filter((l) => l[0] === "OTE").map((l) => l[2]);
const fonctions = codes.filter((c) => /^GF\d{2}$/.test(c));
const groupes = codes.filter((c) => /^GF\d{4}$/.test(c));
if (fonctions.length !== 10) throw new Error(`${fonctions.length} fonctions au lieu de 10`);

const nomFonction = (c) => c.slice(2);
const nomGroupe = (c) => `${c.slice(2, 4)}.${Number(c.slice(4))}`;
const total = ligne("OTE", "_Z"), subventions = ligne("D3", "_Z");
const parFonction = Object.fromEntries(fonctions.map((c) => [nomFonction(c), ligne("OTE", c)]));
const parGroupe = Object.fromEntries(groupes.map((c) => [nomGroupe(c), ligne("OTE", c)]));

const sortie = {
  telecharge: new Date().toISOString().slice(0, 10),
  titre: `Insee, comptes nationaux annuels base 2020, ${titre.trim()}, toutes administrations publiques (S13), Md€`,
  page: PAGE,
  url: URL_XLSX,
  annees: Object.fromEntries(annees.map((a, i) => [a, {
    annee: a,
    total: total[i],
    fonctions: Object.fromEntries(Object.entries(parFonction).map(([k, v]) => [k, v[i]])),
    groupes: Object.fromEntries(Object.entries(parGroupe).map(([k, v]) => [k, v[i]])),
    subventions: subventions[i],
  }])),
};
const fin = sortie.annees[annees.at(-1)];
console.log(annees[0], annees.at(-1), groupes.length, "groupes", fin.total, fin.groupes["10.2"]);
writeFileSync(new URL("../data/cofog-series.js", import.meta.url), `// Généré par scripts/series-cofog.js. Ne pas éditer à la main.\nexport const COFOG = ${JSON.stringify(sortie)};\n`);
