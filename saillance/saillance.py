"""Attention to crime in TV evening news against recorded crime, France, from three official files.

Downloads the INA thematic classification of evening-news subjects (2000 to 2020), the SSMSI
"état 4001" monthly series (1996 to August 2022) and the SSMSI regional base (2016 to 2025),
checks each against its sha256, and writes data/saillance.js: yearly totals only.
Standard library only. Run from modeles/:
    python3 saillance/saillance.py
    python3 saillance/saillance.py ina=ina.csv etat4001=tableaux-4001-ts.xlsx base=reg.csv
"""
import csv
import io
import json
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from collections import defaultdict
from hashlib import sha256
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "data" / "saillance.js"

SOURCES = {
    "ina": {
        "titre": "Classement thématique des sujets de journaux télévisés (janvier 2000 - décembre 2020)",
        "editeur": "INA", "date": "2024-10-15", "licence": "Licence Ouverte",
        "page": "https://www.data.gouv.fr/datasets/classement-thematique-des-sujets-de-journaux-televises-janvier-2000-decembre-2020",
        "url": "https://static.data.gouv.fr/resources/classement-thematique-des-sujets-de-journaux-televises-janvier-2000-decembre-2020/20241015-124725/ina-barometre-jt-tv-donnees-quotidiennes-2000-2020-nbre-sujets-durees-202410.csv",
        "sha256": "a947e5ff85bb55fc48f36afbf435ea59b57492f518e52c7909eabab8bb41236b",
        "champ": "journaux du soir de TF1, France 2, France 3, Arte et M6",
    },
    "etat4001": {
        "titre": "Chiffres départementaux mensuels relatifs aux crimes et délits enregistrés par les services de police et de gendarmerie depuis janvier 1996",
        "editeur": "Ministère de l'Intérieur, SSMSI", "date": "2022-10-31", "licence": "Licence Ouverte",
        "page": "https://www.data.gouv.fr/datasets/chiffres-departementaux-mensuels-relatifs-aux-crimes-et-delits-enregistres-par-les-services-de-police-et-de-gendarmerie-depuis-janvier-1996",
        "url": "https://static.data.gouv.fr/resources/chiffres-departementaux-mensuels-relatifs-aux-crimes-et-delits-enregistres-par-les-services-de-police-et-de-gendarmerie-depuis-janvier-1996/20221031-102847/tableaux-4001-ts.xlsx",
        "sha256": "7779c4bfd7d17cee03533af28b8270d9c57d72d3f468beb53df1fb7f6c103965",
        "champ": "France entière, feuille France_Entière",
    },
    "base": {
        "titre": "Base statistique régionale de la délinquance enregistrée par la police et la gendarmerie nationales",
        "editeur": "Ministère de l'Intérieur, SSMSI", "date": "2026-07-09", "licence": "Licence Ouverte 2.0",
        "page": "https://www.data.gouv.fr/datasets/bases-statistiques-communale-departementale-et-regionale-de-la-delinquance-enregistree-par-la-police-et-la-gendarmerie-nationales",
        "url": "https://static.data.gouv.fr/resources/bases-statistiques-communale-departementale-et-regionale-de-la-delinquance-enregistree-par-la-police-et-la-gendarmerie-nationales/20260709-120055/donnee-reg-data.gouv-2025-geographie2026-produit-le2026-06-25.csv",
        "sha256": "c4eb0da46ca1e1a955ea8a8bcd1fb03e7ad956fdb0105508f58106db48150328",
        "champ": "somme des régions ; le SSMSI note que la somme ne coïncide pas avec son total national corrigé",
    },
}

# Homicides as the SSMSI defines them, blows causing death included (Atlas départemental 2025, édition
# juillet 2026, p.7): index 1, 2, 3, 6 and 51 of état 4001.
INDEX = {"homicides": {1, 2, 3, 6, 51}, "coupsBlessures": {7}}
THEMES = ("Faits divers", "Justice")
BASE = {"homicides": "Homicides", "violences": "Violences physiques hors cadre familial"}


def telecharger(source, local=None):
    """The file, from `local` if given, else from its URL, three tries; it must match the pinned sha256."""
    if local:
        octets = Path(local).read_bytes()
    else:
        for essai in range(3):
            try:
                req = urllib.request.Request(source["url"], headers={"User-Agent": "749-modeles"})
                with urllib.request.urlopen(req, timeout=300) as r:
                    octets = r.read()
                break
            except OSError:
                if essai == 2:
                    raise
    empreinte = sha256(octets).hexdigest()
    if empreinte != source["sha256"]:
        raise SystemExit(f"{source['url']}: sha256 {empreinte}, attendu {source['sha256']}")
    return octets


def ina(octets):
    """Subjects per year: the two crime themes and all themes. Columns: date, channel, empty, theme, subjects, seconds."""
    n = defaultdict(lambda: defaultdict(int))
    for date, _chaine, _, theme, sujets, _duree in csv.reader(io.StringIO(octets.decode("latin-1")), delimiter=";"):
        an = int(date[-4:])
        n[an]["total"] += int(sujets)
        if theme in THEMES:
            n[an][theme] += int(sujets)
    return {an: {"faitsDivers": v["Faits divers"], "justice": v["Justice"], "total": v["total"]} for an, v in sorted(n.items())}


def etat4001(octets):
    """Yearly sums of the France_Entière sheet: homicides, other voluntary assaults, every index."""
    M = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
    z = zipfile.ZipFile(io.BytesIO(octets))
    cibles = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    feuille = next(cibles[s.get(R)] for s in ET.fromstring(z.read("xl/workbook.xml")).iter(M + "sheet") if s.get("name") == "France_Entière")
    chaines = ["".join(t.text or "" for t in si.iter(M + "t")) for si in ET.fromstring(z.read("xl/sharedStrings.xml"))]

    def valeur(c):
        v = c.find(M + "v")
        if v is None:
            return None
        return chaines[int(v.text)] if c.get("t") == "s" else v.text

    lignes = [[valeur(c) for c in r] for r in ET.fromstring(z.read("xl/" + feuille.removeprefix("/xl/"))).iter(M + "row")]
    mois = [int(m[1:5]) for m in lignes[0][2:]]
    t = defaultdict(lambda: defaultdict(float))
    for l in lignes[1:]:
        if not l or l[0] is None:
            continue
        index = int(float(l[0]))
        for an, v in zip(mois, l[2:]):
            if v is None:
                continue
            t[an]["total"] += float(v)
            for nom, ensemble in INDEX.items():
                if index in ensemble:
                    t[an][nom] += float(v)
    # Only whole years.
    complets = {an for an in t if mois.count(an) == 12}
    return {an: {k: round(v) for k, v in t[an].items()} for an in sorted(complets)}


def base(octets):
    """Yearly sums over regions: count and population, for homicides and physical violence outside the family."""
    t = defaultdict(lambda: defaultdict(lambda: [0, 0]))
    for r in csv.DictReader(io.StringIO(octets.decode("utf-8-sig")), delimiter=";"):
        for nom, indicateur in BASE.items():
            if r["indicateur"] == indicateur:
                t[int(r["annee"])][nom][0] += int(r["nombre"])
                t[int(r["annee"])][nom][1] += int(r["insee_pop"])
    return {an: {nom: {"nombre": n, "population": p} for nom, (n, p) in v.items()} for an, v in sorted(t.items())}


def main(locaux={}):
    donnees = {
        "sources": SOURCES,
        "ina": ina(telecharger(SOURCES["ina"], locaux.get("ina"))),
        "etat4001": etat4001(telecharger(SOURCES["etat4001"], locaux.get("etat4001"))),
        "base": base(telecharger(SOURCES["base"], locaux.get("base"))),
    }
    SORTIE.write_text(
        "// Écrit par saillance/saillance.py. Ne pas modifier à la main.\n"
        f"export const SAILLANCE = {json.dumps(donnees, ensure_ascii=False, separators=(',', ':'))};\n"
    )


if __name__ == "__main__":
    import sys
    # Optional: ina=<csv> etat4001=<xlsx> base=<csv>, copies already on disk.
    main(dict(a.split("=", 1) for a in sys.argv[1:]))
