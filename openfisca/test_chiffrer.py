"""data/fiscalite.js is exactly what the pinned OpenFisca-France run produces."""
import tempfile
from pathlib import Path

import chiffrer


def test_sortie_a_jour(monkeypatch):
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "fiscalite.js"
        monkeypatch.setattr(chiffrer, "SORTIE", sortie)
        chiffrer.main()
        assert sortie.read_text() == (chiffrer.RACINE / "data" / "fiscalite.js").read_text()


def test_aah_meme_gain_pour_tous_les_allocataires():
    ecarts = [chiffrer.aah_mensuelle(1600, r) - chiffrer.aah_mensuelle(1033.32, r) for r in (0, 300, 700)]
    assert max(ecarts) - min(ecarts) < 0.01
    assert abs(chiffrer.aah_mensuelle(1033.32, 0) - 1033.32) < 0.01


def test_cellules_encadrent_impot_bareme_dgfip():
    """DGFiP's mean tax at the scale per decile lies between the cells' 1,5-part and 2,2-part foyers (7th to 9th deciles)."""
    import json
    e = json.loads(chiffrer.ENTREES.read_text())
    ir, parts = e["ir2025"], e["partsParFoyer"]
    for c in ir["cellules"][6:9]:
        bornes = []
        for n in (parts["bas"], parts["haut"]):
            revenuPart = max(c["rfrParPart"] - c["horsBareme"] / ir["tauxPfu"] / n, 0.0)
            bornes.append(n * chiffrer.impot_bareme(chiffrer.TBS, revenuPart))
        assert bornes[0] <= c["impotBareme"] <= bornes[1], (c["nom"], bornes, c["impotBareme"])


def test_bareme_14_tranches_a_100000_euros():
    """Hand check of the I-CF748 scale on 100 000 € for one part: 30 311,65 €, against 24 800,50 € under 2025 law."""
    import json
    b = json.loads(chiffrer.ENTREES.read_text())["ir14Tranches"]
    reforme = chiffrer.bareme_ir(b["seuils"], b["taux"])
    assert abs(chiffrer.impot_bareme(reforme, 100000) - 30311.65) <= 1
    assert abs(chiffrer.impot_bareme(chiffrer.TBS, 100000) - 24800.50) <= 1


def test_hors_bareme_croissant_par_decile():
    """DGFiP n° 53 table 2: mean tax outside the scale rises with every decile. Deciles 1 to 4 once held the scale column."""
    import json
    cellules = json.loads(chiffrer.ENTREES.read_text())["ir2025"]["cellules"]
    valeurs = [c["horsBareme"] for c in cellules]
    assert valeurs == sorted(valeurs), valeurs
