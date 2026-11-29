"""Household gain and public-finance cost of each party's Smic target, by household and working time.

Reads data/smic-entrees.json, where `scenarios` holds one target per party text, keyed "<party>:<text id>":
a net or a gross monthly amount for a full-time month, the month it takes effect and its source. Runs
OpenFisca-France with the Smic in force at `mois` and with the Smic each target sets, writes data/smic.js,
a plain ES module the browser can import. Run from modeles/:
    .venv/bin/python openfisca/smic.py
"""
import json
import re
from bisect import bisect_left
from importlib.metadata import version
from pathlib import Path

from openfisca_core.periods import instant
from openfisca_core.reforms import Reform
from openfisca_core.simulation_builder import SimulationBuilder
from openfisca_france import FranceTaxBenefitSystem

RACINE = Path(__file__).resolve().parent.parent
ENTREES = RACINE / "data" / "smic-entrees.json"
SORTIE = RACINE / "data" / "smic.js"
# Each party's 2027 point rise, written by scripts/smic-points.js from models/fonctionpublique.js.
POINTS = RACINE / "data" / "smic-points.json"
HEURES = 151.67
SMIC = "marche_travail.salaire_minimum.smic.smic_b_horaire"
PLAFONDS = "prestations_sociales.aides_logement.allocations_logement.locatif.formule.l_plafonds_loyers.par_zone"

TBS = FranceTaxBenefitSystem()


def parametre(tbs, chemin, instant):
    p = tbs.parameters(instant)
    for k in chemin.split("."):
        p = p[k]
    return p


def avec_smic(horaire):
    class Smic(Reform):
        def apply(self):
            def modifier(p):
                p.marche_travail.salaire_minimum.smic.smic_b_horaire.update(start=instant("2024-01-01"), value=horaire)
                return p
            self.modify_parameters(modifier_function=modifier)
    return Smic(TBS)


def loyer_plafond(menage, zone, instant):
    z = parametre(TBS, PLAFONDS, instant)[zone]
    n = len(menage["enfants"])
    if n == 0:
        return z.couples if menage["conjoint"] else z.personnes_seules
    return z.un_enfant + (n - 1) * z.majoration_par_enf_supp


def simuler(tbs, menage, salaire, quotite, mois, loyer, zone):
    """A Smic earner paid `salaire` gross a month, the same since 2024, renting at `loyer`."""
    an = int(mois[:4])
    mensuel = {f"{a}-{m:02d}": salaire for a in range(an - 2, an + 1) for m in range(1, 13)}
    contrat = "temps_plein" if quotite == 1 else "temps_partiel"
    individus = {"a": {"date_naissance": {"ETERNITY": "1990-01-01"}, "salaire_de_base": mensuel,
                       "contrat_de_travail": {m: contrat for m in mensuel},
                       "heures_remunerees_volume": {m: quotite * HEURES for m in mensuel}}}
    parents, declarants = ["a"], ["a"]
    if menage["conjoint"]:
        individus["b"] = {"date_naissance": {"ETERNITY": "1990-01-01"}}
        parents.append("b")
        declarants.append("b")
    enfants = []
    for i, naissance in enumerate(menage["enfants"]):
        individus[f"e{i}"] = {"date_naissance": {"ETERNITY": naissance}}
        enfants.append(f"e{i}")
    case = {
        "individus": individus,
        "foyers_fiscaux": {"f": {"declarants": declarants, "personnes_a_charge": enfants}},
        "menages": {"m": {"personne_de_reference": ["a"], **({"conjoint": ["b"]} if menage["conjoint"] else {}),
                          "enfants": enfants, "statut_occupation_logement": {mois: "locataire_vide"},
                          "loyer": {mois: loyer}, "zone_apl": {mois: zone}}},
        "familles": {"x": {"parents": parents, "enfants": enfants}},
    }
    s = SimulationBuilder().build_from_entities(tbs, case)
    v = lambda n: float(s.calculate_divide(n, mois).sum())
    r = {
        "salaireNet": v("salaire_net"),
        "primeActivite": v("ppa"),
        "rsa": v("rsa"),
        "aideLogement": v("aide_logement"),
        "prestationsFamiliales": v("prestations_familiales"),
        "impotRevenu": -v("impot_revenu_restant_a_payer"),
    }
    r["revenuDisponible"] = r["salaireNet"] + r["primeActivite"] + r["rsa"] + r["aideLogement"] + r["prestationsFamiliales"] - r["impotRevenu"]
    return {k: round(x, 2) for k, x in r.items()}


def net_temps_plein(tbs, horaire, mois):
    case = {"individus": {"a": {"date_naissance": {"ETERNITY": "1990-01-01"}, "salaire_de_base": {mois: horaire * HEURES},
                                "contrat_de_travail": {mois: "temps_plein"}}},
            "foyers_fiscaux": {"f": {"declarants": ["a"]}}, "menages": {"m": {"personne_de_reference": ["a"]}},
            "familles": {"x": {"parents": ["a"]}}}
    return float(SimulationBuilder().build_from_entities(tbs, case).calculate("salaire_net", mois)[0])


def valider(cle, s):
    """A scenario states exactly one monthly target, net or gross, a source, and an effective month or null."""
    cible = s.get("cible", {})
    if len(cible) != 1 or next(iter(cible)) not in ("net", "brut"):
        raise ValueError(f"scénario {cle} : la cible porte exactement une clé, net ou brut, pas {sorted(cible)}")
    if not s.get("source"):
        raise ValueError(f"scénario {cle} : source absente")
    point = s.get("haussePoint")
    if point is not None and not (isinstance(point.get("hausse"), (int, float)) and isinstance(point.get("indexation"), bool)
                                  and point.get("source")):
        raise ValueError(f"scénario {cle} : haussePoint porte une hausse, une indexation et une source")
    effet = s.get("effet")
    if effet is not None and not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", effet):
        raise ValueError(f"scénario {cle} : effet {effet!r} n'est pas un mois AAAA-MM")


def mois_en_vigueur(effet, annee=2027):
    """Months of `annee` in force. A null effect means the text sets no date: 749 counts the whole year."""
    if effet is None:
        return 12
    a, m = map(int, effet.split("-"))
    return 12 if a < annee else 13 - m if a == annee else 0


def horaire_scenario(cible, mois, smic):
    return round(cible["brut"] / HEURES, 4) if "brut" in cible else horaire_cible(cible["net"], mois, smic)


def horaire_cible(net, mois, smic):
    """Gross hourly Smic that pays `net` for a full-time month, by bisection on the Smic in force."""
    bas, haut = smic, 2 * smic
    for _ in range(60):
        milieu = (bas + haut) / 2
        if net_temps_plein(avec_smic(milieu), milieu, mois) < net:
            bas = milieu
        else:
            haut = milieu
    return round(haut, 4)


# Public-finance cost in 2027 (design prices-wages, r2). Cells: Insee 2025 net EQTP centiles, carried to 2027.
# Levies per worker = labour cost after relief − net wage (OpenFisca). The relief keeps the Smic of
# 1 January 2026 (décret n° 2026-509), so a higher Smic lowers each worker's relief rate.

def travailleurs(tbs, bruts, mois, bandeaux=False):
    n = len(bruts)
    ind = {f"i{i}": {"date_naissance": {"ETERNITY": "1990-01-01"}, "salaire_de_base": {mois: b},
                     "contrat_de_travail": {mois: "temps_plein"}, "heures_remunerees_volume": {mois: HEURES},
                     "effectif_entreprise": {mois: 60}} for i, b in enumerate(bruts)}
    case = {"individus": ind, "foyers_fiscaux": {f"f{i}": {"declarants": [f"i{i}"]} for i in range(n)},
            "menages": {f"m{i}": {"personne_de_reference": [f"i{i}"]} for i in range(n)},
            "familles": {f"x{i}": {"parents": [f"i{i}"]} for i in range(n)}}
    s = SimulationBuilder().build_from_entities(tbs, case)
    cout, net, alleg = (s.calculate(v, mois) for v in ("cout_du_travail", "salaire_net", "allegement_general"))
    if bandeaux:
        alleg = alleg + s.calculate("allegement_cotisation_maladie", mois) + s.calculate("allegement_cotisation_allocations_familiales", mois)
    return [{"brut": b, "cout": float(c), "net": float(x), "prelevements": float(c - x), "allegement": float(a)}
            for b, c, x, a in zip(bruts, cout, net, alleg)]


def brut_depuis_net(tbs, nets, mois):
    """Gross monthly wage paying each net, by interpolation on a 10 € grid."""
    grille = [800 + 10 * i for i in range(2400)]
    vus = [t["net"] for t in travailleurs(tbs, grille, mois)]
    out = []
    for x in nets:
        j = min(max(bisect_left(vus, x), 1), len(vus) - 1)
        out.append(grille[j - 1] + (grille[j] - grille[j - 1]) * (x - vus[j - 1]) / (vus[j] - vus[j - 1]))
    return out


def cellules(f):
    """(net 2025, weight): c5 stands for the bottom 6 %, c6 to c99 for one percent each."""
    c = f["centilesNet2025"]["valeurs"]
    return [(v, (0.06 if k == "c5" else 0.01)) for k, v in c.items()]


def diffusion(x, hyp, d):
    if hyp == "bas":
        return 0.0
    for lo, hi, coef in d[hyp]:
        if lo <= x < hi:
            return coef
    if hyp == "haut" and 1.2 <= x < d["hautNulleA"]:
        return d["haut"][-1][2] * (d["hautNulleA"] - x) / (d["hautNulleA"] - 1.2)
    return 0.0


def are_mensuelle(tbs, brut, instant):
    a = tbs.parameters(instant).chomage.allocations_assurance_chomage.are.allocation
    sjr = brut * 12 / 365
    jour = min(max(a.partie_prop * sjr + a.partie_fixe, a.pourcentage_sjr_seuil * sjr, a.minimum_hors_mayotte), a.pourcentage_sjr_plafond * sjr)
    return jour * 30.42


def finances_publiques(e, smic, cible, grille, vigueur=12, hausse_point=0.0):
    f = e["financesPubliques"]
    mois, instant = "2027-06", "2027-06-01"
    effectif = f["eqtp2025Milliers"]["valeur"] * 1000
    s0 = smic * (1 + f["revalorisationSmic2027"]["valeur"])
    # A target at or below the 2027 Smic forecast raises nothing: the cost is 0, never a cut.
    s1 = max(cible, s0)
    d_smic = s1 / s0 - 1
    apres = avec_smic(s1)
    cel = cellules(f)
    bruts25 = brut_depuis_net(TBS, [v for v, _ in cel], "2025-06")
    croissance = (1 + f["croissanceSalaires"]["2026"]) * (1 + f["croissanceSalaires"]["2027"])
    smic25 = f["smicHoraire2025"]
    multiples = [b / (smic25 * HEURES) for b in bruts25]
    avant = [m * s0 * HEURES if m < 1 else max(b * croissance, s0 * HEURES) for m, b in zip(multiples, bruts25)]
    x0 = [b / (s0 * HEURES) for b in avant]
    t0 = travailleurs(TBS, avant, mois)

    # R-a: total relief on the 2025 rule (general reduction plus the health and family bands) against the Groupe
    # d'experts sur le Smic, 2025 report (76,8 Md€, all funds; the PLFSS figure covers the general regime only).
    r = f["reproduction"]
    t25 = travailleurs(TBS, bruts25, "2025-06", bandeaux=True)
    reduction2025 = sum(w * effectif * 12 * t["allegement"] for (_, w), t in zip(cel, t25)) / 1e9

    # Household transfers per raised worker, full time, from the 2027 forecast s0 to s1 at 2027 rules: the same
    # base as every other term, so a target at s0 gives 0. The household grid (2026 Smic) is for display only.
    transfert = {}
    for k, menage in e["menages"].items():
        loyer = grille[k]["loyer"]
        av = simuler(avec_smic(s0), menage, s0 * HEURES, 1, mois, loyer, e["zone"])
        ap = simuler(apres, menage, s1 * HEURES, 1, mois, loyer, e["zone"])
        transfert[k] = sum(ap[p] - av[p] for p in ("primeActivite", "aideLogement", "prestationsFamiliales", "rsa")) \
            - (ap["impotRevenu"] - av["impotRevenu"])

    # bas: within-quarter spillover, couple household; central: one-year spillover, mean household;
    # haut (adverse): no spillover, single household. The Kramarz and Philippon job losses are computed on the
    # adverse scenario as a sensitivity outside the range: the figures come from the working paper, and the
    # published JPubE text has not been read (gate rule R8, the same as the pension lines).
    scenarios = {"bas": ("haut", "couple", False), "central": ("central", None, False), "haut": ("bas", "seul", True)}
    res = {}
    termes = ("cout", "prelevements", "allegements", "transferts", "remunerationsPubliques", "emploisPerdus", "coutEmplois", "releves")
    for hyp, (diff, menage, emplois_perdus) in scenarios.items():
        nouveaux = []
        for x, b in zip(x0, avant):
            if x < 1:
                nouveaux.append(x * s1 * HEURES)
            else:
                nouveaux.append(max(s1 * HEURES, b * (1 + diffusion(x, diff, f["diffusion"]) * d_smic)))
        t1 = travailleurs(apres, nouveaux, mois)
        poids = [w * effectif for _, w in cel]
        prelev = sum(p * 12 * (b["prelevements"] - a["prelevements"]) for p, a, b in zip(poids, t0, t1)) / 1e9
        allegement = sum(p * 12 * (b["allegement"] - a["allegement"]) for p, a, b in zip(poids, t0, t1)) / 1e9
        releves = sum(p for p, x in zip(poids, x0) if x < s1 / s0) if s1 > s0 else 0.0
        tr = (transfert["couple"] + transfert["seul"]) / 2 if menage is None else transfert[menage]
        transferts = releves * 12 * tr / 1e9
        # Minimum public pay: the party's point rise first (costed on its own line), then the Smic. The Smic line
        # pays only the gap its rise opens above minimum index pay at that point, so no rise costs 0.
        a = f["agentsPublics"]
        ecart = lambda s: max(0.0, s * HEURES - a["indiceMinimum2027"] * a["pointMensuel"] * (1 + hausse_point))
        public = a["agentsPresMinimum"] * (ecart(s1) - ecart(s0)) * 12 * (1 + a["tauxEmployeur"]) / 1e9 if hyp == "haut" else 0.0
        emplois, perte_emplois = 0.0, 0.0
        if emplois_perdus:
            k = f["kramarzPhilippon"]
            for p, x, a0, a1 in zip(poids, x0, t0, t1):
                if 0.95 <= x < s1 / s0:
                    n = p * k["probaSortie"] * -k["elasticite"] * (a1["cout"] / a0["cout"] - 1)
                    emplois += n
                    perte_emplois += n * 12 * (a1["prelevements"] + are_mensuelle(apres, a1["brut"], instant)) / 1e9
        cout = -prelev + transferts + public
        res[hyp] = {"cout": cout, "prelevements": prelev, "allegements": allegement, "transferts": transferts,
                    "remunerationsPubliques": public, "emploisPerdus": emplois, "coutEmplois": perte_emplois, "releves": releves}
        for k in termes:
            if k not in ("emploisPerdus", "releves"):
                res[hyp][k] *= vigueur / 12
    return {"smicHoraire2027": round(s0, 4), "smicHoraireCible": s1, "hausseSmic": round(d_smic, 4),
            "allegements2025Md": round(reduction2025, 2), "allegements2025Experts": r["allegements2025Md"],
            "hypotheses": {h: {k: round(v, 3) for k, v in d.items()} for h, d in res.items()}}


def grille_menages(e, smic, cible, mois):
    zone, instant = e["zone"], f"{mois}-01"
    apres = avec_smic(cible)
    grille = {}
    for cle, menage in e["menages"].items():
        loyer = round(float(loyer_plafond(menage, zone, instant)), 2)
        cas = []
        for q in e["quotites"]:
            avant = simuler(TBS, menage, q * smic * HEURES, q, mois, loyer, zone)
            ensuite = simuler(apres, menage, q * cible * HEURES, q, mois, loyer, zone)
            cas.append({"quotite": q, "avant": avant, "apres": ensuite})
        grille[cle] = {"nom": menage["nom"], "loyer": loyer, "cas": cas}
    return grille


def scenario(e, cle, s, smic, mois, points):
    valider(cle, s)
    # The household grid compares with the Smic in force at `mois`; a target below it is held at it, as in the cost.
    cible = max(horaire_scenario(s["cible"], mois, smic), smic)
    grille = grille_menages(e, smic, cible, mois)
    vigueur = mois_en_vigueur(s.get("effet"))
    if "haussePoint" in s and cle not in points:
        raise ValueError(f"scénario {cle} : point absent de data/smic-points.json, relancer scripts/smic-points.js")
    point = points[cle]["valeur"] if "haussePoint" in s else 0.0
    return {"cible": s["cible"], "effet": s.get("effet"), "source": s["source"], "moisEnVigueur2027": vigueur,
            "smicHoraireCible": cible, "smicNetCible": round(net_temps_plein(avec_smic(cible), cible, mois), 2),
            "haussePoint": {**s["haussePoint"], "valeur": point} if "haussePoint" in s else None,
            "pointNonChiffre": s.get("pointNonChiffre"), "montaigne": s.get("montaigne"),
            "grille": grille, "financesPubliques": finances_publiques(e, smic, cible, grille, vigueur, point)}


def main():
    e = json.loads(ENTREES.read_text())
    points = json.loads(POINTS.read_text())
    mois = e["mois"]
    smic = parametre(TBS, SMIC, f"{mois}-01")
    sortie = {
        "openfiscaFrance": version("openfisca-france"),
        "mois": mois,
        "heuresTempsPlein": HEURES,
        "smicHoraire": smic,
        "smicNet": round(net_temps_plein(TBS, smic, mois), 2),
        "scenarios": {cle: scenario(e, cle, s, smic, mois, points) for cle, s in e["scenarios"].items()},
    }
    js = lambda d: json.dumps(d, ensure_ascii=False, indent=2)
    SORTIE.write_text(
        "// Généré par openfisca/smic.py depuis data/smic-entrees.json. Ne pas éditer à la main.\n"
        f"export const SMIC = {js(sortie)};\n\nexport const ENTREES = {js(e)};\n"
    )
    print(js({k: {m: g["cas"][-1] for m, g in s["grille"].items()} for k, s in sortie["scenarios"].items()}))


if __name__ == "__main__":
    main()
