"""Counts of PTZ loans by year, type and zone, from the SGFGAS open data file.

Reproduces the `ptz` counts of data/residuels.js:
    curl -o opendataptz2022.csv https://static.data.gouv.fr/resources/base-de-donnees-ptz-prets-a-taux-zero/20220412-162011/opendataptz2022.csv
    python3 sgfgas/ptz.py opendataptz2022.csv
The file is Latin-1. Column `type`: 0 old, 1 new. Column `zoco`: zone at issue (A, B, C to 2010; A, B1, B2, C from 2011).
"""
import collections
import csv
import json
import sys

WANTED = {
    "ancien2017": (2017, "0", ["A", "B1"]),
    "neuf2017": (2017, "1", ["A", "B1", "B2", "C"]),
    "ancien2010": (2010, "0", ["A", "B", "C"]),
    "neuf2010": (2010, "1", ["A", "B", "C"]),
}

n = collections.Counter()
with open(sys.argv[1], encoding="latin-1", newline="") as f:
    for r in csv.DictReader(f):
        n[(int(r["an"]), r["type"], r["zoco"])] += 1
print(json.dumps({k: {z: n[(an, t, z)] for z in zones} for k, (an, t, zones) in WANTED.items()}, indent=2))
