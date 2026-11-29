"""data/cascades.js is what cascades.py writes from the two pinned archives.

Downloads both archives unless CASCADES_TWITTER1516 and CASCADES_PHEME name local copies
(their sha256 is checked either way). Run from modeles/:
    python3 -m pytest -q cascades
"""
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cascades  # noqa: E402


def test_sortie_a_jour(monkeypatch):
    locaux = {k: os.environ[v] for k, v in (("twitter1516", "CASCADES_TWITTER1516"), ("pheme", "CASCADES_PHEME")) if v in os.environ}
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "cascades.js"
        monkeypatch.setattr(cascades, "SORTIE", sortie)
        cascades.main(locaux)
        assert sortie.read_text() == (cascades.RACINE / "data" / "cascades.js").read_text()


def test_viralite_chaine_et_etoile():
    from collections import defaultdict
    chaine = defaultdict(list, {0: [1], 1: [2], 2: [3]})
    etoile = defaultdict(list, {0: [1, 2]})
    assert cascades.mesures(chaine, 0, {})[:3] == [4, 3, round(5 / 3, 4)]
    assert cascades.mesures(etoile, 0, {})[:3] == [3, 1, round(4 / 3, 4)]
