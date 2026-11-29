"""Checks that every quote in data/desinfo-rapports.json and data/visibilite-cas.json is on its stated page of its report.

The reports are VIGINUM PDFs (URL in each entry). Download them into one folder as
<cle>.pdf, then run from modeles/ (needs pdftotext, from poppler):
    python3 desinfo/verifier.py <folder>
Exit code 1 if any quote is missing from its page.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
FICHIERS = [RACINE / "data" / "desinfo-rapports.json", RACINE / "data" / "visibilite-cas.json"]


def normaliser(s):
    # Layout extraction varies spaces, apostrophes and hyphens: compare on a common form.
    s = s.replace(" ", " ").replace(" ", " ").replace("’", "'").replace("‑", "-")
    return re.sub(r"\s+", " ", s).strip()


def pages(pdf):
    texte = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    return [normaliser(p) for p in texte.split("\f")]


def manquantes(dossier):
    absentes, total = [], 0
    for rapport in (r for f in FICHIERS for r in json.loads(f.read_text())):
        p = pages(Path(dossier) / f"{rapport['cle']}.pdf")
        for op in rapport["operations"]:
            for champ, valeur in op.items():
                if not isinstance(valeur, list):
                    continue
                for c in valeur:
                    total += 1
                    n = c["page"]
                    if not (isinstance(n, int) and 1 <= n <= len(p) and normaliser(c["texte"]) in p[n - 1]):
                        absentes.append((rapport["cle"], op["nom"], champ, n, c["texte"][:80]))
    return total, absentes


if __name__ == "__main__":
    total, absentes = manquantes(sys.argv[1])
    for a in absentes:
        print("absente", *a)
    print(f"{total} citations, {len(absentes)} absentes")
    sys.exit(1 if absentes else 0)
