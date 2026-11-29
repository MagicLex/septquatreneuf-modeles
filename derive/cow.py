"""Builds data/derive-cow.js from the Caughey, O'Grady and Warshaw (APSR 2019) replication files.

Downloads Replication.zip (1,5 GB, CC0, Harvard Dataverse doi 10.7910/DVN/H9XGEB) into derive/brut/,
reads the country-level posterior samples (4 000 iterations per country and biennium) and writes,
per domain and biennium, the mean and the 10th and 90th percentiles for France and for the average
of the 27 countries. Run from modeles/ (pandas and pyreadstat, e.g. through uv):
    uv run --with pandas --with pyreadstat python derive/cow.py
"""
import hashlib
import json
import urllib.request
import zipfile
from pathlib import Path

import pandas as pd

RACINE = Path(__file__).resolve().parent.parent
BRUT = RACINE / "derive" / "brut"
SORTIE = RACINE / "data" / "derive-cow.js"
URL = "https://dataverse.harvard.edu/api/access/datafile/3350707"
DOMAINES = {
    "econ": "econ_main",  # conservatisme économique absolu
    "humeur": "econ_rel",  # conservatisme économique relatif au statu quo (« mood » de Stimson)
    "social": "soc",
    "immigration": "immi",
}


def archive():
    chemin = BRUT / "cow-Replication.zip"
    if not chemin.exists():
        BRUT.mkdir(parents=True, exist_ok=True)
        requete = urllib.request.Request(URL, headers={"User-Agent": "septquatreneuf-modeles"})
        with urllib.request.urlopen(requete) as r, open(chemin, "wb") as f:
            while bloc := r.read(1 << 20):
                f.write(bloc)
    md5 = hashlib.md5()
    with open(chemin, "rb") as f:
        while bloc := f.read(1 << 20):
            md5.update(bloc)
    return chemin, md5.hexdigest()


def resume(groupes):
    return {b: {"moyenne": float(v.mean()), "p10": float(v.quantile(0.1)), "p90": float(v.quantile(0.9))} for b, v in groupes}


def main():
    chemin, md5 = archive()
    sortie = {"md5": md5, "domaines": {}}
    with zipfile.ZipFile(chemin) as z:
        for cle, nom in DOMAINES.items():
            with z.open(f"Replication/samples/samples_country_all_{nom}_constant_190131-a.dta") as f:
                d = pd.read_stata(f)
            d["biennium"] = d["biennium"].astype(str)
            europe = d.groupby(["iterations", "biennium"])["value"].mean().reset_index()
            sortie["domaines"][cle] = {
                "pays": int(d["country"].nunique()),
                "iterations": int(d["iterations"].nunique()),
                "france": resume(d[d["country"] == "France"].groupby("biennium")["value"]),
                "europe": resume(europe.groupby("biennium")["value"]),
            }
    SORTIE.write_text("// Généré par derive/cow.py depuis la réplication de Caughey, O'Grady et Warshaw (2019), CC0. Ne pas éditer à la main.\n"
                      f"export const COW = {json.dumps(sortie, ensure_ascii=False, separators=(',', ':'))};\n")
    print(f"{SORTIE.name}: {', '.join(sortie['domaines'])}")


if __name__ == "__main__":
    main()
