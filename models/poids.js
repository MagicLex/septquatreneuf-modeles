// Le poids de la France dans le monde depuis 1960 : parts mondiales et partage de la baisse de la part du PIB
// entre population et revenu par habitant. Rang et convergence : models/convergence.js.
// Données : data/poids-series.js, produit par scripts/poids/series.py.

import { POIDS } from "../data/poids-series.js";

export const LIGNES = ["FRA", "DEU", "GBR", "ITA", "ESP", "RUS", "UE27", "USA", "CHN", "IND"];
export const EUROPE = ["FRA", "DEU", "GBR", "ITA", "ESP", "RUS"];

const val = (s, a) => s?.find((x) => x[0] === a)?.[1];
export const nom = (c) => POIDS.pays[c];

// Part du monde, en %, pour population, pib (Maddison), exportations, militaire ; pppsh est déjà une part.
export function parts(serie, code) {
  const S = POIDS[serie];
  if (serie === "pppsh") return S[code].map(([a, v]) => [a, v]);
  return S[code].filter(([a]) => val(S.WLD, a) != null).map(([a, v]) => [a, (100 * v) / val(S.WLD, a)]);
}
export const part = (serie, code, a) => val(parts(serie, code), a);
export const annees = (serie, code) => parts(serie, code).map((x) => x[0]);

// Partage exact, sur Maddison : ln(part du PIB) = ln(part de la population) + ln(PIB par habitant relatif au monde).
// La population du pays et celle du monde viennent de Maddison, comme le PIB : l'identité tient au dernier chiffre.
export function decomposition(code, a0, a1) {
  const pays = POIDS.maddisonLignes[code], popMonde = POIDS.maddison.popMonde;
  const ligne = (a) => {
    const [, pc, pop] = pays.find((x) => x[0] === a);
    const pib = (pc * pop) / 1e6, pibM = val(POIDS.pib.WLD, a), popM = val(popMonde, a);
    return { part: pib / pibM, partPop: pop / popM, relatif: pc / ((pibM * 1e6) / popM) };
  };
  const x0 = ligne(a0), x1 = ligne(a1);
  return {
    a0, a1, debut: x0, fin: x1,
    total: Math.log(x1.part / x0.part),
    population: Math.log(x1.partPop / x0.partPop),
    revenu: Math.log(x1.relatif / x0.relatif),
  };
}

// Indicateurs de richesse (loi n° 2015-411) : première et dernière valeur de chaque série France.
export const indicateurs = () => POIDS.nir.map((i) => ({
  ...i,
  bornes: Object.fromEntries(Object.entries(i.series).map(([k, s]) => [k, { debut: s[0], fin: s.at(-1) }])),
}));
export const FIN_PIB = POIDS.maddison.fin;
export const LOI = "n° 2015-411";
