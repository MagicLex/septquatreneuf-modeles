"""Household consumption in 2023 by CPI post, the base of the essential-goods VAT (tvaEssentiels).

Insee publishes, with the CPI weights, the 2023 consumption by national-accounts product and the matrix that
splits each product into CPI posts. This script applies the matrix and prints the posts that
data/fiscalite-entrees.json holds under tvaEssentiels.postes2023, plus honey (product HA01U9A).
Download the three files from https://www.insee.fr/fr/metadonnees/source/indicateur/p1653/processus-statistique
into one folder, then run from modeles/:
    uv run --with xlrd python openfisca/postes_insee.py <folder>
"""
import collections
import json
import sys
import unicodedata

import xlrd


def main(d):
    s = xlrd.open_workbook(f"{d}/comptesnationaux_definitif_et_semi_definitif_2023_2024.xls").sheet_by_name("donnees")
    valeur = collections.Counter()
    for i in range(1, s.nrows):
        r = s.row_values(i)
        if r[1] == "S14B":
            valeur[r[2]] += float(r[5])
    m = xlrd.open_workbook(f"{d}/matrice_produits_postes.xls").sheet_by_name("donnees")
    poste = collections.Counter()
    for i in range(1, m.nrows):
        _, produit, code, coeff, _ = m.row_values(i)
        if produit in valeur:
            poste[str(int(code))] += valeur[produit] * coeff
    v = xlrd.open_workbook(f"{d}/Varietes_dans_postes_eCOICOPv1_eCOICOPv2.xls").sheet_by_name("varietes - postes")
    libelle = {str(v.row_values(i)[3]).replace(".", "").lstrip("0"): v.row_values(i)[4] for i in range(1, v.nrows)}
    garde = lambda k: (k.startswith("11") and len(k) == 5) or k == "44101" or (k.startswith("1213") and len(k) == 6)
    postes = {k: {"libelle": unicodedata.normalize("NFC", libelle.get(k, "?")), "md2023": round(poste[k], 1)}
              for k in sorted(poste, key=lambda x: x.zfill(6)) if garde(k) and round(poste[k], 1) > 0}
    print(json.dumps({"postes2023": postes, "miel2023": round(valeur["HA01U9A"], 1)}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main(sys.argv[1])
