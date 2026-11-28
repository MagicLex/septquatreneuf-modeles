"""Household gain of the NFP Smic at 1 600 € net, by household and working time.

Reads data/smic-entrees.json, runs OpenFisca-France with the Smic in force at
`mois` and with the Smic raised so that a full-time month pays `smicNetCible`
net, writes data/smic.js, a plain ES module the browser can import. Run from modeles/:
    .venv/bin/python openfisca/smic.py
"""
import json
from importlib.metadata import version
from pathlib import Path

from openfisca_core.periods import instant
from openfisca_core.reforms import Reform
from openfisca_core.simulation_builder import SimulationBuilder
from openfisca_france import FranceTaxBenefitSystem

RACINE = Path(__file__).resolve().parent.parent
ENTREES = RACINE / "data" / "smic-entrees.json"
SORTIE = RACINE / "data" / "smic.js"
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


def main():
    e = json.loads(ENTREES.read_text())
    mois, zone = e["mois"], e["zone"]
    instant = f"{mois}-01"
    smic = parametre(TBS, SMIC, instant)
    cible = horaire_cible(e["smicNetCible"], mois, smic)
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
    sortie = {
        "openfiscaFrance": version("openfisca-france"),
        "mois": mois,
        "heuresTempsPlein": HEURES,
        "smicHoraire": smic,
        "smicHoraireCible": cible,
        "smicNet": round(net_temps_plein(TBS, smic, mois), 2),
        "smicNetCible": e["smicNetCible"],
        "grille": grille,
    }
    js = lambda d: json.dumps(d, ensure_ascii=False, indent=2)
    SORTIE.write_text(
        "// Généré par openfisca/smic.py depuis data/smic-entrees.json. Ne pas éditer à la main.\n"
        f"export const SMIC = {js(sortie)};\n\nexport const ENTREES = {js(e)};\n"
    )
    print(js({k: g["cas"][-1] for k, g in grille.items()}))


if __name__ == "__main__":
    main()
