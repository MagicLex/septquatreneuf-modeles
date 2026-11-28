"""Costs of the RN and NFP tax and benefit measures, in Md€ of 2027.

Reads data/fiscalite-entrees.json, runs OpenFisca-France on representative
households, writes data/fiscalite.js, a plain ES module the browser can import. Run from modeles/:
    .venv/bin/python openfisca/chiffrer.py
"""
import json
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


def ir_14_tranches(e):
    ir, b = e["ir2025"], e["ir14Tranches"]
    reforme = bareme_ir(b["seuils"], b["taux"])
    resultats = []
    for n in e["partsParFoyer"].values():
        md = 0.0
        for c in cellules_ir(ir):
            revenuPart = max(c["rfrParPart"] - c["horsBareme"] / ir["tauxPfu"] / n, 0.0)
            md += ir["foyers"] * c["part"] * n * (impot_bareme(reforme, revenuPart) - impot_bareme(TBS, revenuPart)) / 1e9
        resultats.append(md)
    return {"bas": min(resultats), "haut": max(resultats)}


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
    a = e["aah"]
    base2027 = a["plafondAvril2025"] * rev["prix2026"] * (0.25 + 0.75 * rev["prix2027"])
    ecarts = [aah_mensuelle(a["cibleNfp"], r) - aah_mensuelle(base2027, r) for r in (0, 300, 700)]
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


def borne(d):
    bas, haut = sorted((d["bas"], d["haut"]))
    central = d.get("central", (bas + haut) / 2)
    return {"bas": round(bas, 2), "central": round(central, 2), "haut": round(haut, 2)}


def main():
    e = json.loads(ENTREES.read_text())
    rev = e["revalorisation"]
    requis(rev, "source", "prix2026", "prix2027", "consommation2025", "consommation2026", "consommation2027")
    prix = rev["prix2026"] * rev["prix2027"]
    flat = {k: v * prix for k, v in flat_tax_fourchette(e).items()}
    aah = aah_smic_nfp(e, rev)
    tva = tva_energie(e, rev)
    sortie = {
        "openfiscaFrance": version("openfisca-france"),
        "annee": 2027,
        "mesures": {
            "tvaEnergie": {**borne(tva), "tauxAvant": tva["tauxNormal"], "tauxApres": tva["tauxReduit"]},
            "aahSmicNfp": {**borne(aah), "gainMensuel": round(aah["gainMensuel"], 2),
                           "aah2027": round(aah["base2027"], 2), "allocataires2027": round(aah["allocataires2027"])},
            "finFlatTax": borne(flat),
            "ir14Tranches": borne({k: v * prix for k, v in ir_14_tranches(e).items()}),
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
