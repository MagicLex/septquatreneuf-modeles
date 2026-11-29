// Télécharge le tableau Insee 3.201 (dépenses et recettes des administrations publiques) et écrit data/apu-series.js.
// node scripts/series-apu.js
// Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.

import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PAGE = "https://www.insee.fr/fr/statistiques/8988845";
const URL_XLSX = "https://www.insee.fr/fr/statistiques/fichier/8988845/t_3201_fr.xlsx";
const LIGNES = { depenses: "Total des dépenses", recettes: "Total des recettes" };

const r = await fetch(URL_XLSX, { headers: { "User-Agent": "Mozilla/5.0" } });
if (!r.ok) throw new Error(`${URL_XLSX} : ${r.status}`);
const tmp = mkdtempSync(join(tmpdir(), "749-apu-"));
const f = join(tmp, "t_3201.xlsx");
writeFileSync(f, Buffer.from(await r.arrayBuffer()));
const lire = (membre) => execFileSync("unzip", ["-p", f, membre], { encoding: "utf8", maxBuffer: 1 << 24 });
const xmlChaines = lire("xl/sharedStrings.xml"), xmlFeuille = lire("xl/worksheets/sheet1.xml");
rmSync(tmp, { recursive: true });

const decode = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&apos;/g, "'").replace(/&quot;/g, '"');
const chaines = [...xmlChaines.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => decode(m[1]));
const lignes = [...xmlFeuille.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((m) =>
  [...m[1].matchAll(/<c r="[A-Z]+\d+"([^>]*)>(?:<f>[\s\S]*?<\/f>)?<v>([^<]*)<\/v>/g)].map(([, attr, v]) => (attr.includes('t="s"') ? chaines[Number(v)] : Number(v))),
);

const titre = lignes[0][0];
const annees = lignes.find((l) => l.length > 10 && l.every((x, i) => i === 0 || Number.isInteger(x))).slice(1);
const serie = (libelle) => {
  const l = lignes.find((x) => typeof x[0] === "string" && x[0].trim() === libelle);
  if (!l || l.length !== annees.length + 1) throw new Error(`ligne « ${libelle} » absente ou incomplète`);
  return Object.fromEntries(annees.map((a, i) => [a, Math.round(l[i + 1] * 10) / 10]));
};

const sortie = {
  telecharge: new Date().toISOString().slice(0, 10),
  titre: `Insee, comptes nationaux annuels base 2020, ${titre.trim()}, Md€`,
  page: PAGE,
  url: URL_XLSX,
  depenses: serie(LIGNES.depenses),
  recettes: serie(LIGNES.recettes),
};
console.log(annees[0], annees.at(-1), sortie.depenses[annees.at(-1)], sortie.recettes[annees.at(-1)]);
writeFileSync(new URL("../data/apu-series.js", import.meta.url), `// Généré par scripts/series-apu.js. Ne pas éditer à la main.\nexport const APU = ${JSON.stringify(sortie)};\n`);
