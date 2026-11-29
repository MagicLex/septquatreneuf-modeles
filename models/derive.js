// Dérive gauche-droite des électorats : médiane de l'électeur (Kim-Fording), pente robuste
// à l'autocorrélation (Bartlett, b = 1, lecture fixed-b de Bunzel-Vogelsang), test de boucle
// de Meadows (φ sur les variations successives, nul par bootstrap paramétrique).
// Design : gate drift-r2, r3, r4. Données : data/derive.js (derive/extraire.py).

import { DERIVE } from "../data/derive.js";
import { rng } from "./montecarlo.js";

export const HYPOTHESES = {
  tirages: 10_000,
  graine: 749,
  seuil: 0.9, // P ≥ 0,9 d'un côté : dérive mesurée (intervalle à 80 % hors de zéro)
  fenetres: { longue: "1945-01-01", recente: "2000-01-01" },
  fixedB: { pas: 1000, repetitions: 50_000 },
  taille: { series: 20_000, phis: [0, 0.5, 0.8], tolerance: 0.1 },
  boucle: { panels: 2000 },
  exclusMax: 10, // % des voix sans position au-delà duquel une élection est signalée
};

// Box-Muller sur le générateur commun.
export function normale(u) {
  let garde = null;
  return () => {
    if (garde !== null) { const g = garde; garde = null; return g; }
    const r = Math.sqrt(-2 * Math.log(1 - u())), a = 2 * Math.PI * u();
    garde = r * Math.sin(a);
    return r * Math.cos(a);
  };
}

const annee = (d) => {
  const [y, m, j] = d.split("-").map(Number);
  return y + (m - 1) / 12 + (j - 1) / 365;
};

// Médiane de Kim-Fording (1998), bornes extérieures symétriques (McDonald-Budge 2005).
// partis : [{ pos, part }] ; les partis sans position sont écartés, les parts renormalisées.
export function mediane(partis) {
  const tri = new Map();
  for (const p of partis) {
    if (p.pos == null || !(p.part > 0)) continue;
    tri.set(p.pos, (tri.get(p.pos) ?? 0) + p.part);
  }
  const pts = [...tri].sort((a, b) => a[0] - b[0]);
  if (pts.length === 1) return pts[0][0];
  const total = pts.reduce((s, [, v]) => s + v, 0);
  const k = pts.length;
  const bornes = [];
  for (let i = 0; i < k; i++) {
    const bas = i === 0 ? pts[0][0] - (pts[1][0] - pts[0][0]) / 2 : (pts[i - 1][0] + pts[i][0]) / 2;
    const haut = i === k - 1 ? pts[k - 1][0] + (pts[k - 1][0] - pts[k - 2][0]) / 2 : (pts[i][0] + pts[i + 1][0]) / 2;
    bornes.push([bas, haut]);
  }
  let cumul = 0;
  for (let i = 0; i < k; i++) {
    const f = (100 * pts[i][1]) / total;
    if (cumul + f >= 50) {
      const [L, H] = bornes[i];
      return L + ((50 - cumul) / f) * (H - L);
    }
    cumul += f;
  }
  return pts[k - 1][0];
}

// Pente MCO de y sur x, variance HAC de Newey-West, noyau de Bartlett, largeur M = n.
export function penteHAC(x, y) {
  const n = x.length;
  const mx = x.reduce((a, b) => a + b, 0) / n, my = y.reduce((a, b) => a + b, 0) / n;
  let sxx = 0, sxy = 0;
  for (let i = 0; i < n; i++) { sxx += (x[i] - mx) ** 2; sxy += (x[i] - mx) * (y[i] - my); }
  const b = sxy / sxx;
  const v = x.map((xi, i) => (xi - mx) * (y[i] - my - b * (xi - mx)));
  let omega = 0;
  for (let j = 0; j < n; j++) {
    let g = 0;
    for (let t = j; t < n; t++) g += v[t] * v[t - j];
    omega += (j === 0 ? 1 : 2 * (1 - j / n)) * g;
  }
  const se = Math.sqrt(Math.max(omega, 0)) / sxx;
  const residus = y.map((yi, i) => yi - my - b * (x[i] - mx));
  return { b, se, t: b / se, residus };
}

// Loi limite fixed-b du t de Bartlett (b = 1) : Bunzel-Vogelsang 2005, théorème 1, F(r) = (1, r)
// pour une pente, F(r) = 1 pour une moyenne (Kiefer-Vogelsang, table I). Simulée comme eux :
// sommes partielles normalisées de 1 000 N(0, 1).
const cacheFixedB = new Map();
export function loiFixedB(modele = "tendance", { pas, repetitions } = HYPOTHESES.fixedB, graine = HYPOTHESES.graine) {
  const cle = `${modele}-${pas}-${repetitions}-${graine}`;
  if (cacheFixedB.has(cle)) return cacheFixedB.get(cle);
  const z = normale(rng(graine));
  const x = Array.from({ length: pas }, (_, i) => i + 1);
  const ts = new Float64Array(repetitions);
  const y = new Float64Array(pas);
  for (let r = 0; r < repetitions; r++) {
    for (let i = 0; i < pas; i++) y[i] = z();
    ts[r] = modele === "tendance" ? penteHACPartielles(x, y) : moyenneHACPartielles(y);
  }
  ts.sort();
  cacheFixedB.set(cle, ts);
  return ts;
}

// Bartlett avec M = T se calcule par les sommes partielles (Kiefer-Vogelsang 2002) :
// T·Ω̂ = (2/T) Σ S_t², S_t = Σ_{s≤t} v_s. Le test vérifie l'égalité avec penteHAC.
function bartlettPartielles(v) {
  const n = v.length;
  let s = 0, q = 0;
  for (let t = 0; t < n; t++) { s += v[t]; q += s * s; }
  return (2 / n) * q;
}
export function penteHACPartielles(x, y) {
  const n = x.length;
  let mx = 0, my = 0;
  for (let i = 0; i < n; i++) { mx += x[i]; my += y[i]; }
  mx /= n; my /= n;
  let sxx = 0, sxy = 0;
  for (let i = 0; i < n; i++) { sxx += (x[i] - mx) ** 2; sxy += (x[i] - mx) * (y[i] - my); }
  const b = sxy / sxx;
  const v = new Float64Array(n);
  for (let i = 0; i < n; i++) v[i] = (x[i] - mx) * (y[i] - my - b * (x[i] - mx));
  return b / (Math.sqrt(bartlettPartielles(v)) / sxx);
}
function moyenneHACPartielles(y) {
  const n = y.length;
  let m = 0;
  for (let i = 0; i < n; i++) m += y[i];
  m /= n;
  const v = new Float64Array(n);
  for (let i = 0; i < n; i++) v[i] = y[i] - m;
  return m / (Math.sqrt(bartlettPartielles(v)) / n);
}

export function quantile(trie, p) {
  const i = Math.min(trie.length - 1, Math.max(0, Math.floor(p * trie.length)));
  return trie[i];
}
// P(τ ≤ t) sur la loi simulée.
export function repartition(trie, t) {
  let lo = 0, hi = trie.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (trie[m] <= t) lo = m + 1; else hi = m; }
  return lo / trie.length;
}

// Positions tirées (design drift-r3) : pos + N(0, σ), σ selon que la position est imputée,
// mêmes nombres aléatoires pour un parti dans toutes ses élections et tous les pays.
const SIGMA = DERIVE.sigma;
const borne = (p) => Math.min(10, Math.max(0, p));
export function tiragePositions(graine) {
  const z = normale(rng(graine));
  const bruit = new Map();
  return (id, pos, impute) => {
    if (!bruit.has(id)) bruit.set(id, z());
    return borne(pos + bruit.get(id) * (impute ? SIGMA.fam : SIGMA.src));
  };
}

// Une élection avec un tirage de positions. Les coalitions recalculent leur position
// à partir de leurs membres tirés (règle des coalitions, drift-r2).
function partisTires(e, tirer, positions) {
  const coal = new Map(e.coalitions.map((c) => [String(c.porteur), c]));
  return e.partis.map((p) => {
    const c = coal.get(String(p.id));
    if (c && Object.keys(c.poids).length) {
      let s = 0, w = 0;
      for (const [id, wi] of Object.entries(c.poids)) {
        const m = positions[id];
        if (!m) continue;
        s += tirer(id, m.pos, m.impute) * wi; w += wi;
      }
      return { part: p.part, pos: s / w };
    }
    return { part: p.part, pos: p.pos == null ? null : tirer(String(p.id), positions[p.id]?.pos ?? p.pos, p.impute) };
  });
}

// Positions de base par parti : la première ligne où le parti figure (positions invariantes).
const POSITIONS = (() => {
  const out = {};
  for (const serie of Object.values(DERIVE.series))
    for (const e of serie) {
      for (const p of e.partis) if (p.pos != null && !e.coalitions.some((c) => String(c.porteur) === String(p.id))) out[p.id] ??= { pos: p.pos, impute: p.impute };
      for (const c of e.coalitions) for (const [id, pos] of Object.entries(c.membresPos)) out[id] ??= { pos, impute: impute(id) };
    }
  return out;
})();
function impute(id) {
  for (const serie of Object.values(DERIVE.series))
    for (const e of serie) for (const p of e.partis) if (String(p.id) === String(id)) return p.impute;
  return false;
}

export const pays = () => [...DERIVE.pays, ...DERIVE.pays2000];

export function elections(code, depuis = HYPOTHESES.fenetres.longue) {
  return DERIVE.series[code].filter((e) => e.date >= depuis);
}

// Série ponctuelle (positions ParlGov) avec la part des voix exclue et la part imputée.
export function serie(code, depuis) {
  return elections(code, depuis).map((e) => {
    const exclus = e.partis.filter((p) => p.pos == null).reduce((s, p) => s + p.part, 0);
    const place = e.partis.filter((p) => p.pos != null);
    const tot = place.reduce((s, p) => s + p.part, 0);
    const imputee = (100 * place.filter((p) => p.impute).reduce((s, p) => s + p.part, 0)) / tot;
    return { date: e.date, annee: annee(e.date), mediane: mediane(e.partis), exclus, imputee, participation: e.participation, signale: exclus > HYPOTHESES.exclusMax };
  });
}

// Médianes tirées : tirages × élections, mêmes graines pour tous les pays.
const cacheTirages = new Map();
export function medianesTirees(code, depuis, n = HYPOTHESES.tirages) {
  const cle = `${code}-${depuis}-${n}`;
  if (cacheTirages.has(cle)) return cacheTirages.get(cle);
  const es = elections(code, depuis);
  const out = [];
  for (let d = 0; d < n; d++) {
    const tirer = tiragePositions(HYPOTHESES.graine * 100_003 + d);
    out.push(es.map((e) => mediane(partisTires(e, tirer, POSITIONS))));
  }
  cacheTirages.set(cle, out);
  return out;
}

// Coefficient AR(1) des résidus (pour le contrôle de taille).
export function ar1(r) {
  let num = 0, den = 0;
  for (let i = 1; i < r.length; i++) { num += r[i] * r[i - 1]; den += r[i - 1] ** 2; }
  return num / den;
}

// Taux de fausse « dérive mesurée » d'un côté, sur des AR(1) sans tendance de longueur n.
export function tauxFaux(n, phi, { series } = HYPOTHESES.taille, graine = HYPOTHESES.graine) {
  const z = normale(rng(graine + Math.round(phi * 1000) + 7 * n));
  const loi = loiFixedB();
  const x = Array.from({ length: n }, (_, i) => i);
  let droite = 0, gauche = 0;
  for (let s = 0; s < series; s++) {
    const y = new Array(n);
    let u = z() / Math.sqrt(Math.max(1 - phi * phi, 1e-6));
    for (let i = 0; i < n; i++) { u = i === 0 ? u : phi * u + z(); y[i] = u; }
    const { t } = penteHAC(x, y);
    const p = repartition(loi, t);
    if (p >= HYPOTHESES.seuil) droite++;
    if (1 - p >= HYPOTHESES.seuil) gauche++;
  }
  return { droite: droite / series, gauche: gauche / series };
}

// Seuil du contrôle de taille, tel que fixé par le design (drift-r2) : 10 % par côté, sans marge.
export const tauxMax = () => HYPOTHESES.taille.tolerance;
// Erreur type Monte-Carlo d'un taux de 10 % estimé sur n séries : un taux plus près du seuil
// que 1,96 erreur type est signalé, le nombre de séries est relevé jusqu'à ce qu'aucun ne le soit.
export const margeMC = (n = HYPOTHESES.taille.series) => 1.96 * Math.sqrt(0.09 / n);

// Pente d'un pays sur une fenêtre : intervalle à 80 %, P(droite), P(gauche), verdict.
export function pente(code, depuis) {
  const s = serie(code, depuis);
  const x = s.map((e) => e.annee);
  const point = penteHAC(x, s.map((e) => e.mediane));
  const loi = loiFixedB();
  const tirees = medianesTirees(code, depuis);
  const u = rng(HYPOTHESES.graine + 1);
  const betas = tirees.map((y) => {
    const { b, se } = penteHAC(x, y);
    return b + se * loi[Math.floor(u() * loi.length)];
  }).sort((a, b) => a - b);
  const pDroite = betas.filter((b) => b > 0).length / betas.length;
  const phi = ar1(point.residus);
  const phis = [...HYPOTHESES.taille.phis, Math.max(0, Math.min(phi, 0.99))];
  const taille = phis.map((p) => ({ phi: p, ...tauxFaux(s.length, p) }));
  const max = tauxMax();
  // Le verdict dépend du contrôle au coefficient observé (drift-r2). Un taux à moins de 1,96 erreur type
  // du seuil est recalculé sur dix fois plus de séries, pour que le bruit Monte-Carlo ne décide pas.
  let obs = taille[taille.length - 1], series = HYPOTHESES.taille.series;
  const pres = (o, n) => [o.droite, o.gauche].some((t) => Math.abs(t - max) < margeMC(n));
  if (pres(obs, series)) {
    series *= 10;
    obs = { phi: obs.phi, ...tauxFaux(s.length, obs.phi, { series }) };
    taille[taille.length - 1] = obs;
  }
  const valide = obs.droite <= max && obs.gauche <= max;
  const auBord = pres(obs, series);
  const verdict = !valide || auBord ? "non concluant"
    : pDroite >= HYPOTHESES.seuil ? "droite"
    : 1 - pDroite >= HYPOTHESES.seuil ? "gauche"
    : "aucune";
  const imputee = s.reduce((a, e) => a + e.imputee, 0) / s.length;
  return {
    code, depuis, n: s.length,
    parDecennie: 10 * point.b,
    intervalle: [10 * quantile(betas, 0.1), 10 * quantile(betas, 0.9)],
    centiles: Array.from({ length: 100 }, (_, i) => 10 * quantile(betas, (i + 0.5) / 100)),
    pDroite, pGauche: 1 - pDroite, phiResidus: phi, taille, seriesTaille: series, verdict, imputee, auBord,
  };
}

// Variation par décennie : de la dernière élection de la décennie précédente à la dernière de celle-ci.
export function decennies(code, depuis = HYPOTHESES.fenetres.longue) {
  const s = serie(code, depuis);
  const tirees = medianesTirees(code, depuis);
  const derniere = new Map();
  s.forEach((e, i) => derniere.set(Math.floor(e.annee / 10) * 10, i));
  const decs = [...derniere.keys()].sort();
  const out = [];
  for (let k = 1; k < decs.length; k++) {
    const i0 = derniere.get(decs[k - 1]), i1 = derniere.get(decs[k]);
    const deltas = tirees.map((y) => y[i1] - y[i0]);
    out.push({ decennie: decs[k], delta: s[i1].mediane - s[i0].mediane, pDroite: deltas.filter((d) => d > 0).length / deltas.length });
  }
  return out;
}

// Test de boucle (Meadows), Q1 seulement : φ̂ intra-pays de Δy_t sur Δy_(t-1), lu contre sa loi
// sous φ = 0 (marches aléatoires de même forme, dérive et variance de chaque pays ; Efron-Tibshirani ch. 16).
function phiPanel(panel) {
  let num = 0, den = 0, numP = 0, denP = 0, numN = 0, denN = 0;
  for (const d of panel) {
    const pairs = [];
    for (let i = 1; i < d.length; i++) pairs.push([d[i - 1], d[i]]);
    const m0 = pairs.reduce((s, p) => s + p[0], 0) / pairs.length;
    const m1 = pairs.reduce((s, p) => s + p[1], 0) / pairs.length;
    for (const [a, b] of pairs) {
      num += (a - m0) * (b - m1); den += (a - m0) ** 2;
      if (a > 0) { numP += (a - m0) * (b - m1); denP += (a - m0) ** 2; }
      else { numN += (a - m0) * (b - m1); denN += (a - m0) ** 2; }
    }
  }
  return { tous: num / den, apresDroite: numP / denP, apresGauche: numN / denN };
}

export function variations(code, depuis = HYPOTHESES.fenetres.longue) {
  const m = serie(code, depuis).map((e) => e.mediane);
  return m.slice(1).map((v, i) => v - m[i]);
}

export function nulBoucle(formes, panels = HYPOTHESES.boucle.panels, graine = HYPOTHESES.graine + 2, bruit = 0) {
  const z = normale(rng(graine));
  const out = { tous: [], apresDroite: [], apresGauche: [] };
  for (let k = 0; k < panels; k++) {
    const panel = formes.map(({ n, moyenne, ecart }) => {
      const niveaux = [0];
      for (let i = 1; i <= n; i++) niveaux.push(niveaux[i - 1] + moyenne + ecart * z());
      const obs = niveaux.map((v) => v + bruit * z());
      return obs.slice(1).map((v, i) => v - obs[i]);
    });
    const f = phiPanel(panel);
    for (const c of Object.keys(out)) out[c].push(f[c]);
  }
  for (const c of Object.keys(out)) out[c].sort((a, b) => a - b);
  return out;
}

const formeDe = (d) => {
  const moyenne = d.reduce((a, b) => a + b, 0) / d.length;
  const ecart = Math.sqrt(d.reduce((a, b) => a + (b - moyenne) ** 2, 0) / (d.length - 1));
  return { n: d.length, moyenne, ecart };
};

const lireBoucle = (phi, nul) =>
  phi > quantile(nul, 0.9) ? "renforcement" : phi < quantile(nul, 0.1) ? "equilibrage" : "aucune";

export function boucle(codes = DERIVE.pays) {
  const panel = codes.map((c) => variations(c));
  const obs = phiPanel(panel);
  const nul = nulBoucle(panel.map(formeDe));
  const out = {};
  for (const c of Object.keys(obs))
    out[c] = { phi: obs[c], nul: [quantile(nul[c], 0.1), quantile(nul[c], 0.9)], lecture: lireBoucle(obs[c], nul[c]) };
  // Le verdict n'est publié que si le contrôle de taille tient (même logique que la pente, drift-r2).
  const taille = tailleBoucle(codes);
  return { ...out, taille, verdict: taille.valide ? out.tous.lecture : "non concluant" };
}

// Contrôle de taille du test de boucle : marche aléatoire de même forme, plus un bruit de position.
// « iid » : bruit indépendant d'une élection à l'autre, à l'écart type des tirages (règle de drift-r2).
// « reel » : les écarts tirés eux-mêmes (tirage moins médiane ParlGov), avec leur corrélation d'une élection à l'autre.
export function tailleBoucle(codes = DERIVE.pays, essais = 500) {
  const panel = codes.map((c) => variations(c));
  const formes = panel.map(formeDe);
  const nul = nulBoucle(formes);
  const [q10, q90] = [quantile(nul.tous, 0.1), quantile(nul.tous, 0.9)];
  const taux = (phis) => ({ equilibrage: phis.filter((p) => p < q10).length / phis.length, renforcement: phis.filter((p) => p > q90).length / phis.length });
  const bruit = bruitPosition(codes);
  const iid = taux(nulBoucle(formes, essais, HYPOTHESES.graine + 3, bruit).tous);
  const z = normale(rng(HYPOTHESES.graine + 4)), u = rng(HYPOTHESES.graine + 5);
  const ecarts = codes.map((c) => {
    const point = serie(c).map((e) => e.mediane);
    return medianesTirees(c, HYPOTHESES.fenetres.longue, 1000).map((y) => y.map((v, i) => v - point[i]));
  });
  const phis = [];
  for (let k = 0; k < essais; k++) {
    const p = formes.map(({ n, moyenne, ecart }, j) => {
      const e = ecarts[j][Math.floor(u() * ecarts[j].length)];
      const niveaux = [0];
      for (let i = 1; i <= n; i++) niveaux.push(niveaux[i - 1] + moyenne + ecart * z());
      const obs = niveaux.map((v, i) => v + e[i]);
      return obs.slice(1).map((v, i) => v - obs[i]);
    });
    phis.push(phiPanel(p).tous);
  }
  const max = tauxMax();
  const reel = taux(phis);
  return { bruit, iid, reel, max, valide: [iid, reel].every((t) => t.equilibrage <= max && t.renforcement <= max) };
}

// Écart type de la médiane entre tirages de positions, moyen sur les élections.
export function bruitPosition(codes = DERIVE.pays, n = 500) {
  let s = 0, k = 0;
  for (const c of codes) {
    const t = medianesTirees(c, HYPOTHESES.fenetres.longue, n);
    for (let i = 0; i < t[0].length; i++) {
      const v = t.map((y) => y[i]);
      const m = v.reduce((a, b) => a + b, 0) / v.length;
      s += Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); k++;
    }
  }
  return s / k;
}

// La France contre la moyenne des autres pays sur les mêmes intervalles (interpolation linéaire).
// Corrélation sur les médianes ParlGov, intervalle à 80 % sur les tirages de positions.
function paires(code, autres, mediane) {
  const f = serie(code).map((e, i) => ({ ...e, mediane: mediane(code, i) }));
  const series = autres.map((c) => serie(c).map((e, i) => ({ ...e, mediane: mediane(c, i) })));
  const interp = (s, a) => {
    if (a <= s[0].annee || a >= s[s.length - 1].annee) return null;
    const j = s.findIndex((e) => e.annee >= a);
    const w = (a - s[j - 1].annee) / (s[j].annee - s[j - 1].annee);
    return s[j - 1].mediane + w * (s[j].mediane - s[j - 1].mediane);
  };
  const out = [];
  for (let i = 1; i < f.length; i++) {
    const dl = series.map((s) => {
      const a = interp(s, f[i - 1].annee), b = interp(s, f[i].annee);
      return a == null || b == null ? null : b - a;
    }).filter((v) => v != null);
    if (dl.length) out.push({ date: f[i].date, france: f[i].mediane - f[i - 1].mediane, autres: dl.reduce((a, b) => a + b, 0) / dl.length });
  }
  return out;
}

export function contagion(code = "FRA", autres = DERIVE.pays.filter((c) => c !== "FRA"), n = 1000) {
  const point = Object.fromEntries([code, ...autres].map((c) => [c, serie(c).map((e) => e.mediane)]));
  const p = paires(code, autres, (c, i) => point[c][i]);
  const tirs = Object.fromEntries([code, ...autres].map((c) => [c, medianesTirees(c, HYPOTHESES.fenetres.longue, n)]));
  const rs = [];
  for (let k = 0; k < n; k++) {
    const q = paires(code, autres, (c, i) => tirs[c][k][i]);
    rs.push(correlation(q.map((x) => x.france), q.map((x) => x.autres)));
  }
  rs.sort((a, b) => a - b);
  return { paires: p, correlation: correlation(p.map((x) => x.france), p.map((x) => x.autres)), intervalle: [quantile(rs, 0.1), quantile(rs, 0.9)] };
}

export function correlation(a, b) {
  const n = a.length, ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n;
  let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; }
  return sab / Math.sqrt(saa * sbb);
}
