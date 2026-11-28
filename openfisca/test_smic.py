"""data/smic.js is what the pinned OpenFisca-France run produces, and one case matches the legal scale."""
import json
import re
import tempfile
from pathlib import Path

import smic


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
    for cle, horaire in (("avant", s["smicHoraire"]), ("apres", s["smicHoraireCible"])):
        c = s["grille"]["seul"]["cas"][-1][cle]
        assert c["aideLogement"] == 0
        r = c["salaireNet"]
        bmax = round(0.377 * 638.28, 2)
        bonification = min(bmax, max(0, bmax * (r - 59 * horaire) / (138 * horaire - 59 * horaire)))
        attendu = 638.28 + 0.5985 * r + bonification - max(638.28, r)
        assert abs(c["primeActivite"] - attendu) < 0.01, (cle, c["primeActivite"], attendu)


def test_smic_net_cible_atteint():
    s = lire((smic.RACINE / "data" / "smic.js").read_text())
    assert abs(s["grille"]["seul"]["cas"][-1]["apres"]["salaireNet"] - s["smicNetCible"]) < 0.01
