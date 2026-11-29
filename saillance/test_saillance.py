"""data/saillance.js is what saillance.py writes from the three pinned files.

Downloads the files unless SAILLANCE_INA, SAILLANCE_4001 and SAILLANCE_BASE name local copies
(their sha256 is checked either way). Run from modeles/:
    python3 -m pytest -q saillance
"""
import os
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import saillance  # noqa: E402


def test_sortie_a_jour(monkeypatch):
    noms = (("ina", "SAILLANCE_INA"), ("etat4001", "SAILLANCE_4001"), ("base", "SAILLANCE_BASE"))
    locaux = {k: os.environ[v] for k, v in noms if v in os.environ}
    with tempfile.TemporaryDirectory() as d:
        sortie = Path(d) / "saillance.js"
        monkeypatch.setattr(saillance, "SORTIE", sortie)
        saillance.main(locaux)
        assert sortie.read_text() == (saillance.RACINE / "data" / "saillance.js").read_text()


def test_empreinte_refusee():
    import pytest
    source = dict(saillance.SOURCES["ina"], sha256="0" * 64)
    with tempfile.NamedTemporaryFile() as f:
        f.write(b"autre contenu")
        f.flush()
        with pytest.raises(SystemExit):
            saillance.telecharger(source, f.name)
