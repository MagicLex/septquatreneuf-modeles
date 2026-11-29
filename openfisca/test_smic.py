"""data/smic.js is what the pinned OpenFisca-France run produces, and one case matches the legal scale."""
import json
import re
import tempfile
from pathlib import Path

import pytest

import smic

NFP = "NFP:programme2024"


def lire(js):
    return json.loads(re.search(r"export const SMIC = (\{.*?\});\n", js, re.S).group(1))


def test_sortie_a_jour(monkeypatch):
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "smic.js"
        monkeypatch.setattr(smic, "SORTIE", sortie)
        smic.main()
        assert sortie.read_text() == (smic.RACINE / "data" / "smic.js").read_text()


def test_prime_activite_personne_seule_au_bareme():
    # Prime d'activité, CSS art. D843-1 à D843-3 : montant forfaitaire 638,28 € (décret 2026-222, 1er avril 2026),
    # 59,85 % des revenus d'activité, bonification de 0 à 37,7 % du forfaitaire entre 59 et 138 fois le Smic horaire brut.
    # Personne seule à temps plein, sans aide au logement, donc sans forfait logement.
    s = lire((smic.RACINE / "data" / "smic.js").read_text())
    n = s["scenarios"][NFP]
    for cle, horaire in (("avant", s["smicHoraire"]), ("apres", n["smicHoraireCible"])):
        c = n["grille"]["seul"]["cas"][-1][cle]
        assert c["aideLogement"] == 0
        r = c["salaireNet"]
        bmax = round(0.377 * 638.28, 2)
        bonification = min(bmax, max(0, bmax * (r - 59 * horaire) / (138 * horaire - 59 * horaire)))
        attendu = 638.28 + 0.5985 * r + bonification - max(638.28, r)
        assert abs(c["primeActivite"] - attendu) < 0.01, (cle, c["primeActivite"], attendu)


def test_smic_net_cible_atteint():
    s = lire((smic.RACINE / "data" / "smic.js").read_text())
    for cle, n in s["scenarios"].items():
        if "net" in n["cible"]:
            assert abs(n["grille"]["seul"]["cas"][-1]["apres"]["salaireNet"] - n["cible"]["net"]) < 0.01, cle
            assert abs(n["smicNetCible"] - n["cible"]["net"]) < 0.01, cle


@pytest.mark.parametrize("cible", [{"net": 1600, "brut": 2000}, {}, {"mensuel": 1600}])
def test_cible_mal_formee_arrete_le_calcul(cible):
    with pytest.raises(ValueError):
        smic.valider("X:y", {"cible": cible, "effet": None, "source": "s"})


def test_effet_doit_etre_un_mois():
    with pytest.raises(ValueError):
        smic.valider("X:y", {"cible": {"net": 1600}, "effet": "2027", "source": "s"})


@pytest.mark.parametrize("effet, mois", [(None, 12), ("2026-09", 12), ("2027-01", 12), ("2027-07", 6), ("2027-12", 1), ("2028-01", 0)])
def test_mois_en_vigueur_2027(effet, mois):
    assert smic.mois_en_vigueur(effet) == mois


def test_cible_brute_egale_cible_nette_sur_le_smic_nfp():
    # The gross path, set to the gross hourly the NFP net bisection found, gives the same cost to 1e-6.
    s = lire((smic.RACINE / "data" / "smic.js").read_text())
    e = json.loads(smic.ENTREES.read_text())
    n = s["scenarios"][NFP]
    horaire = smic.horaire_scenario({"brut": n["smicHoraireCible"] * smic.HEURES}, s["mois"], s["smicHoraire"])
    assert abs(horaire - n["smicHoraireCible"]) < 1e-9
    f = smic.finances_publiques(e, s["smicHoraire"], horaire, n["grille"], n["moisEnVigueur2027"])
    for hyp, d in n["financesPubliques"]["hypotheses"].items():
        for k, v in d.items():
            assert abs(f["hypotheses"][hyp][k] - v) < 1e-6, (hyp, k)


def test_cible_sous_le_smic_prevu_coute_zero():
    s = lire((smic.RACINE / "data" / "smic.js").read_text())
    e = json.loads(smic.ENTREES.read_text())
    n = s["scenarios"][NFP]
    f = smic.finances_publiques(e, s["smicHoraire"], s["smicHoraire"], n["grille"])
    assert f["hausseSmic"] == 0
    for d in f["hypotheses"].values():
        assert d["cout"] == 0 and d["emploisPerdus"] == 0
