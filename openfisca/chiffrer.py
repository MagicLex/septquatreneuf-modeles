"""Costs of the RN and NFP tax and benefit measures, in Md€ of 2027.

Reads data/fiscalite-entrees.json, runs OpenFisca-France on representative
households, writes data/fiscalite.js, a plain ES module the browser can import. Run from modeles/:
    .venv/bin/python openfisca/chiffrer.py
"""
import json
import math
from importlib.metadata import version
from pathlib import Path

from openfisca_core.reforms import Reform
from openfisca_core.simulation_builder import SimulationBuilder
from openfisca_france import FranceTaxBenefitSystem

RACINE = Path(__file__).resolve().parent.parent
ENTREES = RACINE / "data" / "fiscalite-entrees.json"
SORTIE = RACINE / "data" / "fiscalite.js"
AN = "2025"
INSTANT = "2025-12-01"
AAH_MONTANT = "prestations_sociales.prestations_etat_de_sante.invalidite.aah.montant"

TBS = FranceTaxBenefitSystem()


def requis(d, *cles):
    for k in cles:
        if d.get(k) is None:
            raise SystemExit(f"entrée manquante : {k}")
    return [d[k] for k in cles]


def simuler(tbs, individu, foyer=None, periode=AN):
    case = {
        "individus": {"a": {"date_naissance": {"ETERNITY": "1970-01-01"}, **individu}},
        "foyers_fiscaux": {"f": {"declarants": ["a"], **(foyer or {})}},
        "menages": {"m": {"personne_de_reference": ["a"]}},
        "familles": {"x": {"parents": ["a"]}},
    }
    return SimulationBuilder().build_from_entities(tbs, case)


# Flat tax (NFP): capital income taxed at the scale instead of the PFU.

def impot(revenu, dividendes, interets, plusValues, bareme):
    foyer = {"f4ba": {AN: revenu}, "f2dc": {AN: dividendes}, "f2tr": {AN: interets},
             "f3vg": {AN: plusValues}, "f2op": {AN: bareme}}
    return -float(simuler(TBS, {}, foyer).calculate("impot_revenu_restant_a_payer", AN)[0])


def cellules_ir(ir):
    """Deciles 1 to 9, then the top decile split into 9 %, 0.9 % and 0.1 % of foyers."""
    h = ir["haut"]
    def reste(grand, petit, k):
        return {c: (grand[c] - k * petit[c]) / (1 - k) for c in ("rfrParPart", "horsBareme")}
    centieme = reste(h["centieme"], h["millieme"], 0.1)
    dixieme = reste(h["dixieme"], h["centieme"], 0.1)
    return ir["cellules"] + [
        {"nom": "90e à 99e centième", "part": 0.09, **dixieme},
        {"nom": "99e centième, hors dernier millième", "part": 0.009, **centieme},
        {"nom": "dernier millième", "part": 0.001, **h["millieme"]},
    ]


def fin_flat_tax(e, echelleDividendes=1.0):
    ir, cap = e["ir2025"], e["capital2024"]
    total = cap["dividendes2DC"] + cap["interets2TR"] + cap["plusValues3VG"]
    parts = {k: cap[c] / total for k, c in (("div", "dividendes2DC"), ("int", "interets2TR"), ("pv", "plusValues3VG"))}
    resultats = []
    for n in e["partsParFoyer"].values():
        md = 0.0
        for c in cellules_ir(ir):
            capitalPart = c["horsBareme"] / ir["tauxPfu"] / n
            revenuPart = max(c["rfrParPart"] - capitalPart, 0.0)
            args = (revenuPart, parts["div"] * capitalPart * echelleDividendes, parts["int"] * capitalPart, parts["pv"] * capitalPart)
            pfu, bareme = impot(*args, False), impot(*args, True)
            md += ir["foyers"] * c["part"] * n * (bareme - min(pfu, bareme)) / 1e9
        resultats.append(md)
    return resultats


def flat_tax_fourchette(e):
    """High and central: static. Low: dividends brought back to their level before the PFU (Comité, r3)."""
    statique = fin_flat_tax(e)
    c = e["comportementDividendes"]
    bas = fin_flat_tax(e, c["avantPfu2017"] / c["apresPfu2018"])
    return {"bas": min(bas), "central": sum(statique) / len(statique), "haut": max(statique)}


# Income tax in 14 brackets (NFP): the LFI-NFP scale of amendment I-CF748, thresholds kept nominal as tabled.

def bareme_ir(seuils, taux):
    class Bareme(Reform):
        def apply(self):
            def modifier(p):
                tranches = p.impot_revenu.bareme_ir_depuis_1945.bareme.brackets
                if len(seuils) > len(tranches):
                    raise SystemExit(f"barème : {len(seuils)} tranches, OpenFisca en a {len(tranches)}")
                for t, s, r in zip(tranches, seuils, taux):
                    t.threshold.update(start="2025-01-01", value=s)
                    t.rate.update(start="2025-01-01", value=r)
                return p
            self.modify_parameters(modifier_function=modifier)
    return Bareme(TBS)


def impot_bareme(tbs, revenu):
    return -float(simuler(tbs, {}, {"f4ba": {AN: revenu}}).calculate("impot_revenu_restant_a_payer", AN)[0])


def taux_marginal(tbs, revenu, pas=100.0):
    return (impot_bareme(tbs, revenu + pas) - impot_bareme(tbs, revenu)) / pas


def elasticite_groupe(e, centile):
    """Insee group elasticity (ES 467-468, tableau 4, modèle 6) for a foyer starting at `centile`; 0 below the paper's field (P10)."""
    for g in e["elasticiteRevenuImposable"]["groupes"]:
        if g["de"] <= centile < g["a"]:
            return g["valeur"]
    return 0.0


def centiles_cellules(ir):
    """Lower centile of each cell of cellules_ir."""
    debuts, c = [], 0.0
    for cellule in cellules_ir(ir):
        debuts.append(round(c, 6))
        c += 100 * cellule["part"]
    return debuts


def centile_revenu_part(ir, revenuPart):
    """Lower centile of the cell whose mean income per part is nearest to `revenuPart`."""
    cellules = cellules_ir(ir)
    k = min(range(len(cellules)), key=lambda i: abs(cellules[i]["rfrParPart"] - revenuPart))
    return centiles_cellules(ir)[k]


def ir_14_tranches(e, p90=None):
    b = e["ir14Tranches"]
    return ir_reforme(e, lambda n: bareme_ir(b["seuils"], b["taux"]), p90)


def ir_reforme(e, reforme_par_parts, p90=None, comportement=True):
    """High and central: static. Low: taxable income responds to the net-of-tax marginal rate with the
    elasticity Insee measured for the foyer's income group (PRINCIPLES 11). `reforme_par_parts(n)` gives the
    reformed system for foyers of n parts."""
    ir = e["ir2025"]
    debuts = centiles_cellules(ir)
    statique, comportement_ = [], []
    for n in e["partsParFoyer"].values():
        reforme = reforme_par_parts(n)
        md = mdc = 0.0
        for k, c in enumerate(cellules_ir(ir)):
            elasticite = p90 if p90 is not None and debuts[k] >= 90 else elasticite_groupe(e, debuts[k])
            revenuPart = max(c["rfrParPart"] - c["horsBareme"] / ir["tauxPfu"] / n, 0.0)
            avant = impot_bareme(TBS, revenuPart)
            poids = ir["foyers"] * c["part"] * n / 1e9
            md += poids * (impot_bareme(reforme, revenuPart) - avant)
            if comportement:
                nets = (1 - taux_marginal(reforme, revenuPart)) / (1 - taux_marginal(TBS, revenuPart))
                mdc += poids * (impot_bareme(reforme, revenuPart * nets ** elasticite) - avant)
        statique.append(md)
        comportement_.append(mdc if comportement else md)
    return {"bas": min(comportement_ + statique), "central": sum(statique) / len(statique), "haut": max(statique)}


# Households with declarants, salaries split evenly, and dependent children.

def foyer(tbs, revenu, enfants=0, couple=False, naissance="1980-01-01", an=AN):
    declarants = ["a", "b"] if couple else ["a"]
    individus = {d: {"date_naissance": {"ETERNITY": naissance}, "salaire_imposable": {an: revenu / len(declarants)}} for d in declarants}
    pac = [f"e{i}" for i in range(enfants)]
    individus.update({e: {"date_naissance": {"ETERNITY": f"{int(an) - 8}-01-01"}} for e in pac})
    case = {
        "individus": individus,
        "foyers_fiscaux": {"f": {"declarants": declarants, "personnes_a_charge": pac}},
        "menages": {"m": {"personne_de_reference": ["a"], **({"conjoint": ["b"]} if couple else {}), "enfants": pac}},
        "familles": {"x": {"parents": declarants, "enfants": pac}},
    }
    return SimulationBuilder().build_from_entities(tbs, case)


def ir_foyer(tbs, revenu, enfants=0, couple=False, naissance="1980-01-01", an=AN):
    return -float(foyer(tbs, revenu, enfants, couple, naissance, an).calculate("impot_revenu_restant_a_payer", an)[0])


# Income tax for under-30s (RN): ERFS 2023 households with a reference person under 30, at the rules for 2023 incomes.
# A household is one foyer: one declarant (high bound) or a couple with two parts (low bound).

def ir_moins_30(e):
    m = e["moinsDe30"]
    an = str(m["annee"])
    resultats = []
    for couple in (False, True):
        md = sum(m["menages"] * t["partMenages"] * ir_foyer(TBS, t["revenuDeclare"], couple=couple, naissance=f"{int(an) - 25}-01-01", an=an)
                 for t in m["tranches"]) / 1e9
        resultats.append(md)
    return {"bas": min(resultats), "haut": max(resultats)}


# Doctors in cumul emploi-retraite (RN): IR with and without their average BNC, on top of their average pension.
# One declarant (high bound) or a couple whose spouse has no income (low bound); incomes brought to 2025 by prices.

def medecins_cumul(e, rev, nombre=None, bnc=None):
    m = e["medecinsCumul"]
    nombre = m["nombre"] if nombre is None else nombre
    bnc = m["bncMoyen"] * rev["prix2025"] if bnc is None else bnc
    retraite = m["retraiteMoyenne"] / rev["prix2026"]
    naissance = f"{int(AN) - m['age']}-01-01"

    def ir(couple, avecBnc):
        declarants = ["a", "b"] if couple else ["a"]
        individus = {d: {"date_naissance": {"ETERNITY": naissance}} for d in declarants}
        individus["a"]["retraite_imposable"] = {AN: retraite}
        if avecBnc:
            individus["a"]["abnc_impo"] = {AN: bnc}
        case = {
            "individus": individus,
            "foyers_fiscaux": {"f": {"declarants": declarants}},
            "menages": {"m": {"personne_de_reference": ["a"], **({"conjoint": ["b"]} if couple else {})}},
            "familles": {"x": {"parents": declarants}},
        }
        return -float(SimulationBuilder().build_from_entities(TBS, case).calculate("impot_revenu_restant_a_payer", AN)[0])

    parMedecin = {couple: ir(couple, True) - ir(couple, False) for couple in (False, True)}
    md = {couple: nombre * x / 1e9 for couple, x in parMedecin.items()}
    return {"bas": md[True], "haut": md[False], "parMedecinSeul": parMedecin[False], "parMedecinCouple": parMedecin[True]}


# Full tax share from the 2nd child (RN): IGF cells by number of children, rules for 2018 incomes, cap ratio to 2025.

def part_deuxieme_enfant():
    class Part(Reform):
        def apply(self):
            def modifier(p):
                p.impot_revenu.calcul_impot_revenu.plaf_qf.quotient_familial.cas_general.enf2.update(start="2018-01-01", value=1)
                return p
            self.modify_parameters(modifier_function=modifier)
    return Part(TBS)


def revenu_pour_cout_qf(cout, enfants, an):
    """Couple income at which the quotient familial for `enfants` children saves `cout` euros (bisection)."""
    bas, haut = 0.0, 2_000_000.0
    for _ in range(40):
        milieu = (bas + haut) / 2
        gain = ir_foyer(TBS, milieu, 0, True, an=an) - ir_foyer(TBS, milieu, enfants, True, an=an)
        bas, haut = (milieu, haut) if gain < cout else (bas, milieu)
    return (bas + haut) / 2


def part_2e_enfant(e):
    q = e["quotientFamilial"]
    an = str(q["annee"])
    reforme = part_deuxieme_enfant()
    plafond = lambda a: float(TBS.parameters(f"{a}-12-01").impot_revenu.calcul_impot_revenu.plaf_qf.plafond_avantages_procures_par_demi_part.general)
    indexation = plafond(2025) / plafond(an)
    bas = haut = statique = 0.0
    for c in q["cellules"]:
        k, n = c["enfants"], c["foyers"]
        cout = c["coutMEuros"] * 1e6 / n
        revenu = revenu_pour_cout_qf(cout, k, an)
        avant = ir_foyer(TBS, revenu, k, True, an=an)
        statique += n * (avant - ir_foyer(reforme, revenu, k, True, an=an))
        # Low: income responds to the lower marginal rate with the Insee group elasticity (PRINCIPLES 11).
        parts = 2 + 0.5 * min(k, 2) + max(k - 2, 0)
        elasticite = elasticite_groupe(e, centile_revenu_part(e["ir2025"], revenu / parts))
        pas = 100.0
        tm = lambda tbs: (ir_foyer(tbs, revenu + pas, k, True, an=an) - ir_foyer(tbs, revenu, k, True, an=an)) / pas
        nets = (1 - tm(reforme)) / (1 - tm(TBS))
        bas += n * (avant - ir_foyer(reforme, revenu * nets ** elasticite, k, True, an=an))
        # High: the new half part is worth the mean of the child half parts the foyer has today.
        haut += n * min(plafond(an), cout / (2 * k - 2))
    return {"bas": bas * indexation / 1e9, "haut": haut * indexation / 1e9, "basStatique": statique * indexation / 1e9, "indexation": indexation}


# Family allowances for French nationals only (RN): Cnaf AF paid by family type, times the census share of
# families whose reference person is foreign; couples scaled down for mixed couples (low bound).

def af_francais(e):
    """Share of AF spending that goes to families with no French parent (low, high)."""
    a = e["allocationsFamiliales"]
    n = a["naissances"]
    mixte = n["deuxParentsEtrangers"] / (n["deuxParentsEtrangers"] + n["unParentFrancais"])
    total = sum(t["euros"] for t in a["montantsMensuels"])
    haut = sum(t["euros"] * a["partEtrangere"][str(t["enfants"])] for t in a["montantsMensuels"]) / total
    bas = sum(t["euros"] * a["partEtrangere"][str(t["enfants"])] * (mixte if t["couple"] else 1.0) for t in a["montantsMensuels"]) / total
    return {"bas": a["depenses2024"] * bas / 1e9, "haut": a["depenses2024"] * haut / 1e9, "partMixte": mixte}


# AAH at the NFP Smic (R3: the programme's own 1 600 € net).

def aah_mensuelle(montant, revenu_activite_mensuel):
    class Montant(Reform):
        def apply(self):
            def modifier(p):
                noeud = p
                for nom in AAH_MONTANT.split("."):
                    noeud = noeud.children[nom]
                noeud.update(start="2024-01-01", value=montant)
                return p
            self.modify_parameters(modifier_function=modifier)
    individu = {"handicap": {"2025-12": True}, "taux_incapacite": {"2025-12": 0.85},
                "taux_capacite_travail": {"2025-12": 0.0},
                "salaire_imposable": {m: revenu_activite_mensuel for m in [f"2023-{i:02d}" for i in range(1, 13)] + [f"2024-{i:02d}" for i in range(1, 13)] + [f"2025-{i:02d}" for i in range(1, 13)]}}
    return float(simuler(Montant(TBS), individu, periode="2025-12").calculate("aah", "2025-12")[0])


def aah_smic_nfp(e, rev):
    return aah_cible(e, rev, e["aah"]["cibleNfp"])


def aah_base2027(e, rev):
    return e["aah"]["plafondAvril2025"] * rev["prix2026"] * (0.25 + 0.75 * rev["prix2027"])


def aah_cible(e, rev, cible):
    a = e["aah"]
    base2027 = aah_base2027(e, rev)
    ecarts = [aah_mensuelle(cible, r) - aah_mensuelle(base2027, r) for r in (0, 300, 700)]
    if max(ecarts) - min(ecarts) > 0.01:
        raise SystemExit(f"AAH : le gain devrait être le même pour tous les allocataires, trouvé {ecarts}")
    delta = ecarts[0]
    allocataires = a["allocatairesFin2024"] * (1 + a["croissanceAnnuelle"]) ** 2.5
    bas = allocataires * 12 * delta / 1e9
    entrants = a["partTauxReduit"] * allocataires * (delta / base2027) * 12 * delta / 2 / 1e9
    return {"bas": bas, "haut": bas + entrants, "base2027": base2027, "gainMensuel": delta, "allocataires2027": allocataires}


# Energy VAT (RN): static, base = VAT borne in 2024 divided by its rate.

def tva_energie(e, rev):
    p = TBS.parameters(INSTANT).taxation_indirecte.tva
    normal, reduit = float(p.taux_normal), float(p.taux_reduit)
    t = e["tvaEnergie2024"]
    abo = t["partAbonnement"]
    requis(abo, "electricite", "gaz")
    croissance = rev["consommation2025"] * rev["consommation2026"] * rev["consommation2027"]
    resultats = {}
    for borne in ("bas", "haut"):
        petrole = t["produitsPetroliersMd"] * (1 - reduit / normal)
        # 2024 law: subscriptions at the reduced rate, consumption at the normal rate. 2025 law: all at the normal rate.
        reseaux = sum(t[k + "Md"] / (normal - (normal - reduit) * abo[k][borne]) * (normal - reduit) for k in ("electricite", "gaz"))
        resultats[borne] = (petrole + reseaux) * croissance
    return {**resultats, "tauxNormal": normal, "tauxReduit": reduit}


# Essential-goods VAT (RN): the tva_energie method, rate to 0 % on Insee 2023 posts carried to 2027.
# The programme ties the measure to "forte inflation": below that trigger it is 0 at low and central
# (one rule for both parties: the NFP price freeze ends before 2027), so `siEnVigueur` holds the cost if it applied.

def montants_essentiels(e, rev):
    """2027 consumption including tax of an Insee 2023 post, in Md€."""
    t = e["tvaEssentiels"]
    postes, g = t["postes2023"], t["croissance2023a2025"]
    suite = rev["consommation2026"] * rev["consommation2027"]
    groupe = lambda p: "eau" if p == "44101" else "hygiene" if p.startswith("1213") else "alimentation"
    return lambda p: (t["miel2023"] if p == "miel" else postes[p]["md2023"]) * g[groupe(p)] * suite / 1e3


def tva_essentiels(e, rev):
    t = e["tvaEssentiels"]
    postes = t["postes2023"]
    montant = montants_essentiels(e, rev)
    perte = lambda md, taux: md / (1 + taux) * taux
    categories = {c["nom"]: sum(perte(montant(p), c["taux"]) for p in c["postes"]) for c in t["categoriesAmdt16"]}
    h = t["hygiene"]
    part = h["partProtectionsDans121325"]
    hygiene = sum(perte(montant(p), h["taux"]) for p in h["postes"] if p != "121325") \
        + perte(montant("121325") * part, h["tauxProtections"]) + perte(montant("121325") * (1 - part), h["taux"])
    k = t["classesHaut"]
    haut = sum(perte(montant(p), 0.055) for p in postes if p.startswith(k["alimentation"]) or p == k["eau"]) \
        + sum(perte(montant(p), t["tauxHautHygiene"]) for p in postes if p.startswith(k["hygiene"]))
    alimentaire = sum(categories.values())
    d = t["declencheur"]
    return {"siEnVigueur": {"bas": alimentaire, "central": alimentaire + hygiene, "haut": haut},
            "categories": categories, "hygiene": hygiene,
            "declencheurAtteint": False, "prevision2027": d["prevision2027"]}


# MoDem reduced rate (design costing-taxes-partis r3): the posts at 5,5 % go to 2,1 %, same posts and bounds as the RN line.

def tva_taux_reduit_modem(e, rev):
    t, m = e["tvaEssentiels"], e["partis"]["modem"]["tvaTauxReduit"]
    montant = montants_essentiels(e, rev)
    perte = lambda md: md / (1 + m["avant"]) * (m["avant"] - m["apres"])
    protections = perte(montant("121325") * t["hygiene"]["partProtectionsDans121325"])
    bas = sum(perte(montant(p)) for c in t["categoriesAmdt16"] if c["taux"] == m["avant"] for p in c["postes"])
    k = t["classesHaut"]
    haut = sum(perte(montant(p)) for p in t["postes2023"] if p.startswith(k["alimentation"]) or p == k["eau"])
    return {"bas": bas + protections, "haut": haut + protections}


# Static measures on official aggregates (r5).

def bareme_progressif(base, tranches):
    """Tax on `base` with [[upper bound or None, rate], ...]."""
    impot, bas = 0.0, 0.0
    for haut, taux in tranches:
        haut = float("inf") if haut is None else haut
        if base > bas:
            impot += (min(base, haut) - bas) * taux
        bas = haut
    return impot


def accise_electricite(e):
    """NFP: the electricity excise back to 1 €/MWh (households) and 0,5 €/MWh (businesses), I-CF1312."""
    a = e["acciseElectricite"]
    poids = [s["twh"] * s["tauxEnVigueur"] for s in a["segments"]]
    baisse = [1 - s["tauxNfp"] / s["tauxEnVigueur"] for s in a["segments"]]
    central = a["rendement2026"] * sum(p * b for p, b in zip(poids, baisse)) / sum(poids)
    return {"bas": a["rendement2026"] * min(baisse) / 1e9, "central": central / 1e9, "haut": a["rendement2026"] * max(baisse) / 1e9}


def indices_pareto(s):
    """Pareto index of the top inheritances from each CAE quantile: above a threshold x, a Pareto tail of index a
    has mean x * a / (a - 1), so a = r / (r - 1) with r = mean above / threshold. DMTG 2010 gives the thicker
    tail (high), ISF 2017 heirs the thinner one (low)."""
    a = lambda q: (r := q["moyenneAuDela"] / q["seuil"]) / (r - 1)
    q = s["quantilesCae"]
    return {"bas": a(q["heritiersIsf2017"]), "haut": a(q["dmtg2010"])}


def heritages(s, alpha, n=200_000):
    """Direct-line inheritances per heir, 2018: lognormal fitted to the mean and to the share above the allowance,
    Pareto tail above the top `queue` share. Returns (amount, weight) pairs and the number of heirs."""
    from statistics import NormalDist
    N = NormalDist()
    heritiers = s["droitsEnfants2018"] / s["droitsMoyensHeritier"]
    moyenne = s["transmisEnfants2018"] / heritiers
    z = N.inv_cdf(1 - s["partImposes"])
    c = math.log(s["abattement"]) - math.log(moyenne)
    sigma = z + math.sqrt(z * z - 2 * c)
    mu = math.log(moyenne) - sigma * sigma / 2
    q = s["queue"]
    xq = math.exp(mu + sigma * N.inv_cdf(1 - q))
    corps = [(math.exp(mu + sigma * N.inv_cdf((i + 0.5) / n * (1 - q))), (1 - q) / n) for i in range(n)]
    m = n // 4
    queue = [(xq * (1 - (i + 0.5) / m) ** (-1 / alpha), q / m) for i in range(m)]
    return corps + queue, heritiers


def droits(points, heritiers, abattement, tranches):
    return heritiers * sum(w * bareme_progressif(max(x - abattement, 0.0), tranches) for x, w in points)


def successions(e, rev):
    """RN (allowance 120 000 €) and NFP (I-2677) on one distribution. Duties scaled so current law gives the
    Trésor's 7,1 Md€ (2018), then to 2024 by the successions yield and to 2027 by prices."""
    s = e["successions"]
    portage = s["successions2024"] / s["droitsTotal2018"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"] / 1e9
    rn, nfp, calage = [], [], []
    for alpha in indices_pareto(s).values():
        points, heritiers = heritages(s, alpha)
        actuel = droits(points, heritiers, s["abattement"], s["baremeActuel"])
        k = s["droitsEnfants2018"] / actuel
        calage.append(k)
        rn.append(k * (actuel - droits(points, heritiers, s["rn"]["abattement"], s["baremeActuel"])) * portage)
        nfp.append(k * (droits(points, heritiers, s["nfp"]["abattement"], s["nfp"]["bareme"]) - actuel) * portage)
    return {"rn": {"bas": min(rn), "haut": max(rn)}, "nfp": {"bas": min(nfp), "haut": max(nfp)}, "calage": calage}


def isf_climat(e, rev, bareme=None):
    """NFP: ISF of I-1933 on the DGFiP 2017 brackets, net of reductions and the cap at the 2017 net/gross ratio,
    less the IFI in force. Top bracket: scale on the mean (low) or a Pareto tail (high). Climate coefficients
    and professional assets above 2 M€ are not costed."""
    i = e["isf"]
    net = i["net2017"] / i["brut2017"]
    prix = rev["prix2026"] * rev["prix2027"]
    def total(tranches, bareme, croissance, pareto, departs):
        t = 0.0
        for k, c in enumerate(tranches):
            n = c["redevables"] - (departs if k == len(tranches) - 1 else 0)
            w = c["patrimoineMoyen"] * croissance
            if pareto and "seuil" in c:
                seuil = c["seuil"] * croissance
                alpha = w / (w - seuil)
                m = 20_000
                t += n * sum(bareme_progressif(seuil * (1 - (j + 0.5) / m) ** (-1 / alpha), bareme) for j in range(m)) / m
            else:
                t += n * bareme_progressif(w, bareme)
        return t
    departs = i["departsNetsParAn"] * i["anneesDeparts"]
    bareme = bareme or i["bareme"]
    bas = total(i["tranches2017"], bareme, 1.0, False, departs) * net * prix
    haut = total(i["tranches2017"], bareme, i["croissanceBaseHaut"], True, 0) * net * prix
    ifi = i["ifi2025"] * prix
    return {"bas": (bas - ifi) / 1e9, "haut": (haut - ifi) / 1e9,
            "brut2017Modele": total(i["tranches2017"], i["bareme2017"], 1.0, False, 0)}


def cvae(e):
    """RN: CVAE at zero in 2027 (I-817). Range from the 2025 yield and the PLF 2027 forecast at current law.
    No corporate tax term in the range (r7); the deductibility effect is a sensitivity outside it."""
    c = e["cvae"]
    bas, haut = sorted((c["rendement2025"], c["rendement2027"]))
    cout = lambda r: r - c["trajectoireRn2027"]
    ev = c["evaluationPlf2023"]
    return {"bas": cout(bas) / 1e9, "central": cout(c["rendement2027"]) / 1e9, "haut": cout(haut) / 1e9,
            "partRetourIs2023": 1 - ev["netIs"] / ev["brut"]}


def dutreil(e, rev):
    """RN: Dutreil exemption from 75 % to 100 %. The cost is the duty still paid on pact transfers.
    Low: PLF 2027 tax expenditure times the Cour des comptes duty to expenditure ratio. High: the Cour's
    duty itself, carried from 2024 to 2027 by prices."""
    d = e["dutreil"]
    ratios = [v["droits"] / v["depenseFiscale"] for v in d["cour"].values()]
    prix = rev["prix2025"] * rev["prix2026"] * rev["prix2027"]
    return {"bas": d["depenseFiscale2027"] * min(ratios) / 1e9, "haut": d["cour"]["2024"]["droits"] * prix / 1e9,
            "ratios": ratios}


def ir_veuf(retraite, demi_part):
    individu = {"date_naissance": {"ETERNITY": "1950-01-01"}, "statut_marital": {AN: "veuf"}, "retraite_imposable": {AN: retraite}}
    foyer = {"caseL": {AN: True}} if demi_part else {}
    return -float(simuler(TBS, individu, foyer).calculate("impot_revenu_restant_a_payer", AN)[0])


def gain_demi_part(retraite):
    """Cas type: income tax saved by a widow living alone with the half part of art. 195-1 a."""
    return ir_veuf(retraite, False) - ir_veuf(retraite, True)


def demi_part_veuves(e, rev):
    """RN: half part of art. 195-1 a, b, e for widowed persons with a child (I-2563), the five-year condition
    removed (r9). Newly eligible net of current beneficiaries at both ends, times the mean gain per household.
    Low: every 110102 and 110103 beneficiary counted as widowed. High: the pre-2009 scope less 110102, capped
    by the widowed count with a child."""
    v = e["demiPartVeuves"]
    plaf = TBS.parameters.impot_revenu.calcul_impot_revenu.plaf_qf.plafond_avantages_procures_par_demi_part.celib
    avant = v["avant2009"]
    gain_bas = avant["cout2009"] / avant["menages2007"] * plaf(INSTANT) / plaf("2009-01-01") * rev["prix2026"] * rev["prix2027"]
    gain_haut = v["cout2027"] / v["beneficiaires2027"]
    avec_enfant = {k: v["veufsHorsCouple2022"] * (1 - s) for k, s in v["sansEnfant"].items()}
    n_bas = avec_enfant["haut"] - v["beneficiaires2027"] - v["anciensCombattants"]
    n_haut = min(avant["menages2007"] - v["beneficiaires2027"], avec_enfant["bas"])
    return {"bas": n_bas * gain_bas / 1e9, "haut": n_haut * gain_haut / 1e9, "gainBas": gain_bas, "gainHaut": gain_haut,
            "nouveauxBas": n_bas, "nouveauxHaut": n_haut, "avecEnfant": avec_enfant,
            "nonIdentifies": v["beneficiaires2027"] + v["anciensCombattants"], "plafond": float(plaf(INSTANT))}


# NFP contributions and CSG (designs r6, r7, r8).

SECU_DEPLAFONNEES = ["mmid_employeur_net_allegement", "vieillesse_deplafonnee_employeur", "famille_net_allegement",
                     "vieillesse_deplafonnee_salarie", "mmid_salarie"]
SECU_PLAFONNEES = ["vieillesse_plafonnee_employeur", "vieillesse_plafonnee_salarie"]


def taux_secu(salaire_mensuel, variables, pas=100.0, mois="2025-06"):
    """Marginal social security contribution rate (L. 242-1 base) of a private-sector manager, OpenFisca."""
    def somme(w):
        individu = {"salaire_de_base": {mois: w}, "categorie_salarie": {mois: "prive_cadre"},
                    "effectif_entreprise": {mois: 250}, "contrat_de_travail": {mois: "temps_plein"}}
        sim = simuler(TBS, individu)
        return sum(float(sim.calculate(v, mois)[0]) for v in variables)
    return -(somme(salaire_mensuel + pas) - somme(salaire_mensuel)) / pas


def partage_valeur(e):
    """NFP: intéressement, participation and employer top-ups in the L. 242-1 base (n° 2625, n° 106). The yield
    is the DSS net cost of the exemptions (contributions less the forfait social they no longer bear)."""
    n = e["partageValeur"]["netes"]
    return {"bas": sum(n["2026"].values()) / 1e9, "haut": sum(n["2027"].values()) / 1e9,
            "central": sum(n["2027"].values()) / 1e9}


def heures_sup(e):
    """NFP: overtime back in the contribution base: the cost of the employee reduction and employer deduction."""
    h = e["heuresSup"]
    return {"bas": sum(h["2026"].values()) / 1e9, "haut": sum(h["2027"].values()) / 1e9,
            "central": sum(h["2027"].values()) / 1e9, "partSalariale": h["2027"]["salariale"] / sum(h["2027"].values())}


def dividendes_cotisations(e, rev):
    """NFP: dividends received by persons in the L. 242-1 base (n° 2625). Low: uncapped rates on the dividend
    base scaled back to its level before the PFU (Comité). High: uncapped plus capped rates on the whole base."""
    d = e["dividendesCotisations"]
    pss = d["pssMensuel2025"]
    bas_taux = taux_secu(2 * pss, SECU_DEPLAFONNEES)
    haut_taux = bas_taux + taux_secu(0.5 * pss, SECU_PLAFONNEES)
    base = e["capital2024"]["dividendes2DC"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"]
    c = e["comportementDividendes"]
    return {"bas": base * c["avantPfu2017"] / c["apresPfu2018"] * bas_taux / 1e9, "haut": base * haut_taux / 1e9,
            "tauxBas": bas_taux, "tauxHaut": haut_taux, "base2027": base}


def surcotisation(e):
    """NFP: 1,78 % employer and 1,60 % employee on pay above 4 PSS (n° 91). Pareto tail fitted on the 2025
    P95 and P99 of net full-time-equivalent pay; 4 PSS placed on the net scale by the managers' net to gross
    ratio (Insee, high) or OpenFisca's at 4 PSS (low). Carried to 2027 by the PSS."""
    s = e["surcotisation"]
    alpha = math.log(0.05 / 0.01) / math.log(s["p99"] / s["p95"])
    seuil_brut = s["plafonds"] * s["pss2025"] / 12
    def masse(ratio):
        seuil_net = seuil_brut * ratio
        part = 0.01 * (s["p99"] / seuil_net) ** alpha
        return s["eqtp2023"] * part * 12 * seuil_net / (alpha - 1) / ratio
    individu = {"salaire_de_base": {"2025-06": seuil_brut}, "categorie_salarie": {"2025-06": "prive_cadre"},
                "effectif_entreprise": {"2025-06": 250}, "contrat_de_travail": {"2025-06": "temps_plein"}}
    ratio_of = float(simuler(TBS, individu).calculate("salaire_net", "2025-06")[0]) / seuil_brut
    ratio_insee = s["netSurBrutCadres"]["net"] / s["netSurBrutCadres"]["brut"]
    taux = s["tauxEmployeur"] + s["tauxSalarie"]
    evol = s["pss2027"] / s["pss2025"]
    valeurs = sorted(masse(r) * taux * evol / 1e9 for r in (ratio_of, ratio_insee))
    d9 = s["p99"] * (0.01 / 0.10) ** (1 / alpha)
    return {"bas": valeurs[0], "haut": valeurs[1], "alpha": alpha, "d9Pareto": d9,
            "ratioInsee": ratio_insee, "ratioOpenfisca": ratio_of}


def brut_depuis_net(nets, mois="2025-06"):
    """Annual gross pay for each annual net pay, inverted on an OpenFisca grid of a private employee
    (employee contributions, CSG and CRDS)."""
    grille = [1000.0 * 1.25 ** i for i in range(30)]
    def net(brut):
        individu = {"salaire_de_base": {mois: brut / 12}, "categorie_salarie": {mois: "prive_non_cadre"},
                    "effectif_entreprise": {mois: 250}, "contrat_de_travail": {mois: "temps_plein"}}
        return 12 * float(simuler(TBS, individu).calculate("salaire_net", mois)[0])
    points = [(net(g), g) for g in grille]
    def inverse(x):
        for (n0, g0), (n1, g1) in zip(points, points[1:]):
            if x <= n1:
                return g0 + (g1 - g0) * (x - n0) / (n1 - n0)
        n0, g0 = points[-1]
        return g0 * x / n0
    return [inverse(x) for x in nets]


def salaries_bruts(e, alpha):
    """BTS 2023 persons: gross pay per point and weight, the CCSS 2023 salaried CSG, and its growth to 2027."""
    c = e["csgProgressive"]
    s = c["salaries2023"]
    nets, poids = [], []
    for i, n in enumerate(s["effectifs"]):
        if i + 1 < len(s["bornesNet"]):
            pts = [(s["bornesNet"][i] + s["bornesNet"][i + 1]) / 2]
        else:
            k = 200
            pts = [s["bornesNet"][i] * (1 - (j + 0.5) / k) ** (-1 / alpha) for j in range(k)]
        nets += pts
        poids += [n / len(pts)] * len(pts)
    y = c["csgSalaries"]
    ccss2023 = sum(y["2024"][k] / (1 + y["croissance2024"][k]) for k in ("prive", "public"))
    return brut_depuis_net(nets), poids, ccss2023, sum(y["2027"].values()) / ccss2023


def csg_progressive(e, alpha):
    """NFP: CSG scale of n° 103 and n° 104 by slice of a person's gross income. Activity: the BTS 2023
    distribution of total net pay per person, turned into gross pay, with a Pareto tail of index `alpha` above
    the open bracket, carried to 2027 by the CCSS growth of the salaried CSG. Current law on it is checked against
    the CCSS 2023 salaried yield. Replacement and capital income take the activity ratio. Low (n° 103): scale
    on every base, replacement income measured against its normal rate. High (n° 104): reduced rates kept."""
    c = e["csgProgressive"]
    bruts, poids, ccss2023, evol = salaries_bruts(e, alpha)
    flat = c["tauxActivite"] * (1 - c["abattementActivite"])
    actuel = sum(w * flat * g for w, g in zip(poids, bruts))
    reforme = sum(w * bareme_progressif(g * evol, c["bareme"]) for w, g in zip(poids, bruts))
    ratio = reforme / (actuel * evol)
    r = c["rendement2027"]
    perte_activite_capital = (1 - ratio) * (r["activite"] + r["capital"])
    ratio_remplacement = ratio * flat / c["tauxRemplacement"]
    perte_remplacement = (1 - ratio_remplacement) * r["remplacement"]
    return {"bas": -(perte_activite_capital + perte_remplacement) / 1e9, "haut": -perte_activite_capital / 1e9,
            "ratio": ratio, "personnes2023": sum(poids), "modele2023": actuel, "ccss2023": ccss2023,
            "casType": bareme_progressif(c["casTypeBrut"], c["bareme"]),
            "casTypeActuel": c["casTypeBrut"] * flat}


# Today's parties (designs costing-taxes-partis r1 and r2): the June 2024 functions with each party's parameters.

def taux_par_rfr(rfr, parts, bandes):
    """Rate of the first band whose threshold, raised by its amount per extra half-part, the foyer's RFR does
    not exceed. bandes: [[threshold for one part or None, amount per half-part, rate], ...]."""
    for seuil, demi, taux in bandes:
        if seuil is None or rfr <= seuil + 2 * demi * (parts - 1):
            return taux
    raise ValueError("bandes sans dernière tranche ouverte")


def bandes_csg_retraite(instant=INSTANT):
    """The current CSG-on-pensions bands of OpenFisca-France, as taux_par_rfr bands (labels, not rates)."""
    s = TBS.parameters(instant).prelevements_sociaux.contributions_sociales.csg.remplacement.seuils
    return [[s.seuil_rfr1.seuil_rfr1, s.seuil_rfr1.demi_part_suppl_rfr1, "exonere"],
            [s.seuil_rfr2.seuil_rfr2, s.seuil_rfr2.demi_part_suppl_rfr2, "taux_reduit"],
            [s.seuil_rfr3.seuil_rfr3, s.seuil_rfr3.demi_part_suppl_rfr3, "taux_intermediaire"],
            [None, 0, "taux_plein"]]


def csg_rfr_ps(e):
    """PS (PPL 3252 art. 1): one rate on the whole activity income by band of RFR per first part plus
    2 971 € per extra half-part. The deduction of L. 136-1-1 stays, so a cell changes by (rate / 9,2 % − 1)
    of its activity yield. The activity base is spread over the DGFiP cells like RFR; parts per foyer 1,5 or 2,2."""
    ps, c, ir = e["partis"]["ps"], e["csgProgressive"], e["ir2025"]
    bandes = [[seuil, ps["csgDemiPart"], taux] for seuil, taux in ps["csgBandes"]]
    cellules = cellules_ir(ir)
    poids = [x["part"] * x["rfrParPart"] for x in cellules]
    resultats = []
    for n in e["partsParFoyer"].values():
        ecart = sum(w * (taux_par_rfr(x["rfrParPart"] * n, n, bandes) / c["tauxActivite"] - 1) for w, x in zip(poids, cellules))
        resultats.append(ecart / sum(poids) * c["rendement2027"]["activite"] / 1e9)
    return {"bas": min(resultats), "haut": max(resultats)}


def cotisation_pss(e, alpha, plafonds, point):
    """Écologistes: `point` of uncapped contribution on gross pay above `plafonds` PSS, on the BTS persons
    carried to 2027. Annual PSS per person."""
    bruts, poids, _, evol = salaries_bruts(e, alpha)
    seuil = plafonds * e["surcotisation"]["pss2027"]
    masse = sum(w * max(g * evol - seuil, 0.0) for w, g in zip(poids, bruts))
    return {"bas": point * masse / 1e9, "haut": point * masse / 1e9, "masse": masse}


def csg_point(e, point):
    """Écologistes: one more point of CSG on each base: the CCSS 2027 yield over the base's normal rate."""
    c = e["csgProgressive"]
    r = c["rendement2027"]
    md = point * (r["activite"] / c["tauxActivite"] + r["remplacement"] / c["tauxRemplacement"] + r["capital"] / c["tauxActivite"]) / 1e9
    return {"bas": md, "haut": md}


def successions_partis(e, rev):
    """LFI, PS and Écologistes on the June 2024 distribution, calibration and Pareto draws. PS: the 200 000 € lifetime
    allowance per inheritance (low) or shared by two estates (high). Écologistes: the current allowance and scale
    with I-CF178's two brackets. LFI (I-1085): allowance of 150 000 € and 100 % above 12 M€ on the current scale."""
    s, P = e["successions"], e["partis"]
    portage = s["successions2024"] / s["droitsTotal2018"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"] / 1e9
    lfi, ps_un, ps_deux, eco = [], [], [], []
    for alpha in indices_pareto(s).values():
        points, heritiers = heritages(s, alpha)
        actuel = droits(points, heritiers, s["abattement"], s["baremeActuel"])
        k = s["droitsEnfants2018"] / actuel * portage
        lfi.append(k * (droits(points, heritiers, P["lfi"]["successionsAbattement"], P["lfi"]["successionsBareme"]) - actuel))
        ab = P["ps"]["successionsAbattement"]
        ps_un.append(k * (droits(points, heritiers, ab, P["ps"]["successionsBareme"]) - actuel))
        ps_deux.append(k * (droits(points, heritiers, ab / 2, P["ps"]["successionsBareme"]) - actuel))
        eco.append(k * (droits(points, heritiers, s["abattement"], P["ecologistes"]["successionsBareme"]) - actuel))
    return {"lfi": {"bas": min(lfi), "haut": max(lfi)},
            "ps": {"bas": min(ps_un + ps_deux), "haut": max(ps_un + ps_deux)},
            "ecologistes": {"bas": min(eco), "haut": max(eco)}}


def seuils_ir_actuels():
    b = TBS.parameters(INSTANT).impot_revenu.bareme_ir_depuis_1945.bareme
    return [float(x) for x in b.thresholds], [float(x) for x in b.rates]


def ir_tranche_ecologistes(e):
    """Écologistes: a 60 % bracket above 250 000 €, per part (low yield) or per foyer (high yield)."""
    t = e["partis"]["ecologistes"]["irTranche"]
    seuils, taux = seuils_ir_actuels()
    def reforme(par_foyer):
        def f(n):
            seuil = t["seuil"] / n if par_foyer else t["seuil"]
            return bareme_ir(seuils + [seuil], taux + [t["taux"]])
        return f
    a, b = ir_reforme(e, reforme(False)), ir_reforme(e, reforme(True))
    return {"bas": min(a["bas"], b["bas"]), "central": (a["central"] + b["central"]) / 2, "haut": max(a["haut"], b["haut"])}


def ir_gel_modem(e):
    """MoDem: the 2027 scale not indexed. The 2026 thresholds against the PLF 2027 thresholds raised by 2,1 %,
    on the same incomes: static."""
    g = 1 + e["partis"]["modem"]["indexationIr2027"]
    seuils, taux = seuils_ir_actuels()
    return ir_reforme(e, lambda n: bareme_ir([x / g for x in seuils], taux), comportement=False)


# RN on cbRn2027 (design costing-taxes-partis r4).

def part_immobilier(bandes, x):
    """Share of real estate in gross wealth at wealth x: linear between the Insee band means, flat beyond them."""
    pts = [(w, (rp + aut) / 100) for w, rp, aut in bandes]
    if x <= pts[0][0]:
        return pts[0][1]
    for (w0, s0), (w1, s1) in zip(pts, pts[1:]):
        if x <= w1:
            return s0 + (s1 - s0) * (x - w0) / (w1 - w0)
    return pts[-1][1]


def successions_rn_immobilier(e, rev, part=None):
    """Real estate up to the exemption leaves the base of each direct-line inheritance, on top of the allowance.
    High: the exemption per heir. Low: per estate, shared by `heritiersParSuccession` heirs. June 2024 distribution,
    calibration and Pareto draws."""
    s, r = e["successions"], e["partis"]["rn"]["successionsImmobilier"]
    part = part or (lambda x: part_immobilier(r["partImmobilier"]["bandes"], x))
    portage = s["successions2024"] / s["droitsTotal2018"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"] / 1e9
    def droits_exo(points, heritiers, plafond):
        return heritiers * sum(w * bareme_progressif(max(x - s["abattement"] - min(plafond, part(x) * x), 0.0), s["baremeActuel"])
                               for x, w in points)
    couts = {"heritier": [], "succession": []}
    for alpha in indices_pareto(s).values():
        points, heritiers = heritages(s, alpha)
        actuel = droits(points, heritiers, s["abattement"], s["baremeActuel"])
        k = s["droitsEnfants2018"] / actuel * portage
        couts["heritier"].append(k * (actuel - droits_exo(points, heritiers, r["exoneration"])))
        couts["succession"].append(k * (actuel - droits_exo(points, heritiers, r["exoneration"] / r["heritiersParSuccession"])))
    return {"bas": min(couts["succession"]), "haut": max(couts["heritier"])}


def smic_imposable_annuel(an):
    """Net taxable pay of a full-time employee at the Smic over the year, from OpenFisca's legal Smic by month."""
    p = TBS.parameters.marche_travail.salaire_minimum.smic
    total = 0.0
    for i in range(1, 13):
        mois = f"{an}-{i:02d}"
        brut = float(p.smic_b_horaire(f"{mois}-01")) * float(p.nb_heures_travail_mensuel(f"{mois}-01"))
        individu = {"salaire_de_base": {mois: brut}, "categorie_salarie": {mois: "prive_non_cadre"},
                    "effectif_entreprise": {mois: 250}, "contrat_de_travail": {mois: "temps_plein"}}
        total += float(simuler(TBS, individu).calculate("salaire_imposable", mois)[0])
    return total


def ir_moins_30_plafond(e):
    """RN young workers « jusqu'à 4 SMIC », on the ERFS 2023 brackets of ir_moins_30, rules for 2023 incomes.
    Low reading: only foyers at or below the ceiling per declarant are exempt. High reading: the first 4 Smic
    of every declarant are exempt. One declarant or a couple, as in ir_moins_30."""
    m = e["moinsDe30"]
    an = str(m["annee"])
    plafond = e["partis"]["rn"]["irMoins30"]["plafondSmic"] * smic_imposable_annuel(an)
    naissance = f"{int(an) - 25}-01-01"
    resultats = []
    for couple in (False, True):
        n = 2 if couple else 1
        ir = lambda x: ir_foyer(TBS, x, couple=couple, naissance=naissance, an=an)
        sous = sum(m["menages"] * t["partMenages"] * ir(t["revenuDeclare"]) for t in m["tranches"] if t["revenuDeclare"] <= n * plafond)
        tranche = sum(m["menages"] * t["partMenages"] * (ir(t["revenuDeclare"]) - ir(max(t["revenuDeclare"] - n * plafond, 0.0)))
                      for t in m["tranches"])
        resultats += [sous / 1e9, tranche / 1e9]
    return {"bas": min(resultats), "haut": max(resultats), "plafond": plafond}


def soignants_cumul(e, rev):
    """RN care staff in cumul (I-661): general practitioners and nurses, each with its own count and mean income,
    on the June 2024 doctors' cases. The GPs' BNC is the doctors' DSS mean times the CARMF GP to all-doctors ratio."""
    c = e["partis"]["rn"]["soignantsCumul"]
    bnc_mg = e["medecinsCumul"]["bncMoyen"] * rev["prix2025"] * c["bncGeneralistes2022"] / c["bncMedecins2022"]
    bnc_inf = 12 * c["revenuMensuelInfirmiers2022"] * c["prix2023"] * rev["prix2024"] * rev["prix2025"]
    mg = medecins_cumul(e, rev, c["generalistes"], bnc_mg)
    inf = medecins_cumul(e, rev, c["infirmiers"], bnc_inf)
    return {"bas": mg["bas"] + inf["bas"], "haut": mg["haut"] + inf["haut"], "bncGeneralistes": bnc_mg, "bncInfirmiers": bnc_inf}


def cvae_ecologistes(e, rev):
    """Écologistes: the CVAE restored at its full level before the 2023 phase-out (PLF 2023 evaluation, gross,
    carried by prices) against the 2025 and 2027 yields. No corporate tax term in the range (r7)."""
    c = e["cvae"]
    plein = c["evaluationPlf2023"]["brut"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"]
    bas, haut = sorted((plein - c["rendement2027"], plein - c["rendement2025"]))
    return {"bas": bas / 1e9, "central": (plein - c["rendement2027"]) / 1e9, "haut": haut / 1e9, "plein2027": plein}


def borne(d):
    bas, haut = sorted((d["bas"], d["haut"]))
    central = d.get("central", (bas + haut) / 2)
    return {"bas": round(bas, 2), "central": round(central, 2), "haut": round(haut, 2)}


def main():
    e = json.loads(ENTREES.read_text())
    rev = e["revalorisation"]
    requis(rev, "source", "prix2024", "prix2025", "prix2026", "prix2027", "consommation2025", "consommation2026", "consommation2027")
    prix = rev["prix2026"] * rev["prix2027"]
    flat = {k: v * prix for k, v in flat_tax_fourchette(e).items()}
    aah = aah_smic_nfp(e, rev)
    tva = tva_energie(e, rev)
    qf = part_2e_enfant(e)
    af = af_francais(e)
    succ = successions(e, rev)
    isf = isf_climat(e, rev)
    cv = cvae(e)
    du = dutreil(e, rev)
    dv = demi_part_veuves(e, rev)
    pv = partage_valeur(e)
    hs = heures_sup(e)
    dc = dividendes_cotisations(e, rev)
    sc = surcotisation(e)
    cp = csg_progressive(e, sc["alpha"])
    ess = tva_essentiels(e, rev)
    med = medecins_cumul(e, rev)
    rn30 = ir_moins_30_plafond(e)
    soin = soignants_cumul(e, rev)
    P = e["partis"]
    sp = successions_partis(e, rev)
    aah_lfi = aah_cible(e, rev, P["lfi"]["aahCible"])
    pauvrete2027 = P["ps"]["seuilPauvrete2024"] * rev["prix2025"] * rev["prix2026"] * rev["prix2027"]
    aah_ps = aah_cible(e, rev, pauvrete2027)
    aah_eco = aah_cible(e, rev, aah_base2027(e, rev) + P["ecologistes"]["aahHausse"])
    isf_eco = isf_climat(e, rev, P["ecologistes"]["isfBareme"])
    ir60 = ir_tranche_ecologistes(e)
    gel = ir_gel_modem(e)
    cv_eco = cvae_ecologistes(e, rev)
    aahs = lambda a: {**borne(a), "gainMensuel": round(a["gainMensuel"], 2), "allocataires2027": round(a["allocataires2027"])}
    sortie = {
        "openfiscaFrance": version("openfisca-france"),
        "annee": 2027,
        "mesures": {
            "tvaEnergie": {**borne(tva), "tauxAvant": tva["tauxNormal"], "tauxApres": tva["tauxReduit"]},
            "tvaEssentiels": {"bas": 0.0, "central": 0.0, "haut": round(ess["siEnVigueur"]["haut"], 2),
                              "siEnVigueur": {k: round(v, 2) for k, v in ess["siEnVigueur"].items()},
                              "categories": {k: round(v, 3) for k, v in ess["categories"].items()},
                              "hygiene": round(ess["hygiene"], 3), "declencheurAtteint": ess["declencheurAtteint"],
                              "prevision2027": ess["prevision2027"]},
            "aahSmicNfp": {**borne(aah), "gainMensuel": round(aah["gainMensuel"], 2),
                           "aah2027": round(aah["base2027"], 2), "allocataires2027": round(aah["allocataires2027"])},
            "finFlatTax": borne(flat),
            "ir14Tranches": {**borne({k: v * prix for k, v in ir_14_tranches(e).items()}),
                             "basAlternativeP90": round(ir_14_tranches(e, e["elasticiteRevenuImposable"]["alternativeP90"])["bas"] * prix, 2)},
            "irMoins30": borne({k: v * rev["prix2024"] * rev["prix2025"] * prix for k, v in ir_moins_30(e).items()}),
            "part2eEnfant": {**borne({k: qf[k] * prix for k in ("bas", "haut")}), "basStatique": round(qf["basStatique"] * prix, 2),
                             "indexationPlafond": round(qf["indexation"], 4)},
            "afFrancais": {**borne({k: af[k] * rev["prix2025"] * prix for k in ("bas", "haut")}), "partCouplesMixtes": round(af["partMixte"], 4)},
            "acciseElectricite": borne({k: v * rev["prix2027"] for k, v in accise_electricite(e).items()}),
            "successionsRn": {**borne(succ["rn"]), "calage": [round(k, 4) for k in succ["calage"]],
                              "alphaPareto": {k: round(v, 4) for k, v in indices_pareto(e["successions"]).items()}},
            "successionsNfp": borne(succ["nfp"]),
            "isfClimat": {**borne(isf), "brut2017Modele": round(isf["brut2017Modele"] / 1e9, 2)},
            "cvae": {**borne(cv), "partRetourIs2023": round(cv["partRetourIs2023"], 4)},
            "dutreil": {**borne(du), "ratiosDroits": [round(r, 4) for r in du["ratios"]]},
            "demiPartVeuves": {**borne(dv), "gainBas": round(dv["gainBas"]), "gainHaut": round(dv["gainHaut"]),
                               "nouveauxBas": round(dv["nouveauxBas"]), "nouveauxHaut": round(dv["nouveauxHaut"]),
                               "nonIdentifies": round(dv["nonIdentifies"]), "gainCasType": round(gain_demi_part(e["demiPartVeuves"]["casTypePension"]))},
            "partageValeur": borne(pv),
            "heuresSup": {**borne(hs), "partSalariale": round(hs["partSalariale"], 4)},
            "dividendesCotisations": {**borne(dc), "tauxBas": round(dc["tauxBas"], 4), "tauxHaut": round(dc["tauxHaut"], 4),
                                      "base2027": round(dc["base2027"] / 1e9, 2)},
            "surcotisation": {**borne(sc), "alpha": round(sc["alpha"], 4), "d9Pareto": round(sc["d9Pareto"]),
                              "ratioInsee": round(sc["ratioInsee"], 4), "ratioOpenfisca": round(sc["ratioOpenfisca"], 4)},
            "csgProgressive": {**borne(cp), "ratio": round(cp["ratio"], 4), "personnes2023": round(cp["personnes2023"]),
                               "modele2023": round(cp["modele2023"] / 1e9, 1), "ccss2023": round(cp["ccss2023"] / 1e9, 1),
                               "casType": round(cp["casType"]), "casTypeActuel": round(cp["casTypeActuel"])},
            "medecinsCumul": {**borne({k: med[k] * prix for k in ("bas", "haut")}),
                              "parMedecinSeul": round(med["parMedecinSeul"] * prix), "parMedecinCouple": round(med["parMedecinCouple"] * prix)},
            "lfiSuccessions": borne(sp["lfi"]),
            "lfiAah": aahs(aah_lfi),
            "psSuccessions": borne(sp["ps"]),
            "psCsgRfr": borne(csg_rfr_ps(e)),
            "psAah": {**aahs(aah_ps), "cible": round(pauvrete2027, 2)},
            "ecologistesCotisationPss": borne(cotisation_pss(e, sc["alpha"], 1, P["ecologistes"]["cotisationPoint"])),
            "ecologistesIsf": borne(isf_eco),
            "ecologistesSuccessions": borne(sp["ecologistes"]),
            "ecologistesIr60": borne({k: v * prix for k, v in ir60.items()}),
            "ecologistesCvae": {**borne(cv_eco), "plein2027": round(cv_eco["plein2027"] / 1e9, 2)},
            "ecologistesCsgPoint": borne(csg_point(e, P["ecologistes"]["csgPoint"])),
            "ecologistesAah": aahs(aah_eco),
            "modemIrGel": borne({k: v * prix for k, v in gel.items()}),
            "modemTvaTauxReduit": borne(tva_taux_reduit_modem(e, rev)),
            "rnTvaEssentiels": {k: round(v, 2) for k, v in ess["siEnVigueur"].items()},
            "rnIrMoins30": {**borne({k: rn30[k] * rev["prix2024"] * rev["prix2025"] * prix for k in ("bas", "haut")}),
                            "plafond2023": round(rn30["plafond"])},
            "rnSuccessionsImmobilier": borne(successions_rn_immobilier(e, rev)),
            "rnSoignantsCumul": {**borne({k: soin[k] * prix for k in ("bas", "haut")}),
                                 "bncGeneralistes": round(soin["bncGeneralistes"]), "bncInfirmiers": round(soin["bncInfirmiers"])},
        },
    }
    js = lambda d: json.dumps(d, ensure_ascii=False, indent=2)
    SORTIE.write_text(
        "// Généré par openfisca/chiffrer.py depuis data/fiscalite-entrees.json. Ne pas éditer à la main.\n"
        f"export const FISCALITE = {js(sortie)};\n\nexport const ENTREES = {js(e)};\n"
    )
    print(json.dumps(sortie["mesures"], ensure_ascii=False))


if __name__ == "__main__":
    main()
