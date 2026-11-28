"""data/fiscalite.json is exactly what the pinned OpenFisca-France run produces."""
import tempfile
from pathlib import Path

import chiffrer


def test_sortie_a_jour(monkeypatch):
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "fiscalite.json"
        monkeypatch.setattr(chiffrer, "SORTIE", sortie)
        chiffrer.main()
        assert sortie.read_text() == (chiffrer.RACINE / "data" / "fiscalite.json").read_text()


def test_aah_meme_gain_pour_tous_les_allocataires():
    ecarts = [chiffrer.aah_mensuelle(1600, r) - chiffrer.aah_mensuelle(1033.32, r) for r in (0, 300, 700)]
    assert max(ecarts) - min(ecarts) < 0.01
    assert abs(chiffrer.aah_mensuelle(1033.32, 0) - 1033.32) < 0.01
