"""Builds data/derive.js from ParlGov Release 2024 and the Ministère de l'Intérieur 2024 files.

Downloads each raw file into derive/brut/ (not versioned), checks its md5, then writes
the elections, party positions, imputation flags, coalition positions and the two
position-error sigmas (design drift-r3). Run from modeles/:
    python3 derive/extraire.py
"""
import csv
import hashlib
import json
import math
import sqlite3
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
BRUT = RACINE / "derive" / "brut"
SORTIE = RACINE / "data" / "derive.js"

FICHIERS = {
    "parlgov": ("https://dataverse.harvard.edu/api/access/datafile/10437086", "parlgov-stable.db", "42c08766b8d5f78a8c504c1b0f4f5885"),
    "leg2024": ("https://static.data.gouv.fr/resources/elections-legislatives-des-30-juin-et-7-juillet-2024-resultats-definitifs-du-1er-tour/20240710-171318/resultats-definitifs-par-regions.csv", "leg2024-t1-regions.csv", None),
    "eu2024": ("https://static.data.gouv.fr/resources/resultats-des-elections-europeennes-du-9-juin-2024/20240613-154915/resultats-definitifs-par-region.csv", "eu2024-regions.csv", None),
}

# Fixed criterion (design drift-r2, Countries): Western European democracies with free
# national elections continuously since 1950, in ParlGov.
PAYS = ["AUT", "BEL", "CHE", "DEU", "DNK", "FIN", "FRA", "GBR", "IRL", "ISL", "ITA", "LUX", "NLD", "NOR", "SWE"]
PAYS_2000 = ["ESP", "GRC", "PRT"]
DEBUT = "1945-01-01"
PARLEMENT, EUROPE = 13, 1

# Ministère de l'Intérieur 2024 nuances to ParlGov party ids. None: no position (excluded, reported).
# Coalitions UG, ENS (with HOR, an ENS member under its own nuance) and UXD are placed by the coalition rule.
NUANCES_2024 = {
    "RN": 270, "LR": 658, "REC": 2860, "EXD": 2079, "DVD": 285, "UDI": 2273, "DVC": 2858,
    "DVG": 177, "EXG": 2083, "ECO": 2249, "SOC": 1539, "FI": 2644, "COM": 686, "VEC": 873, "RDG": 1492,
    "DSV": None, "REG": None, "DIV": None,
    "UG": "UG", "ENS": "ENS", "HOR": "ENS", "UXD": "UXD",
}
# Members and their 9 June 2024 European lists (Intérieur, "Libellé abrégé de liste").
# A member inside a joint list takes the joint list's ParlGov row (design drift-r2, Coalitions).
COALITIONS_2024 = {
    "UG": {"LFI - UP": 2644, "REVEIL EUR": 1539, "EUROPE ÉCOLOGIE": 873, "GAUCHE UNIE": 686},
    "ENS": {"BESOIN D'EUROPE": 2643},
    "UXD": {None: 658},  # LR candidates allied with the RN: the LR position
}

# Joint lists ParlGov does not record as alliances: (country, date) -> members that ran inside one.
# FRA EP 2019: MoDem (509) on the list "Renaissance soutenue par La République en marche, le MoDem et ses
# partenaires" (Ministère de l'Intérieur, résultats des élections européennes 2019).
JOINTES_NON_RELEVEES = {("FRA", "2019-05-26"): {509}}


def telecharger(cle):
    url, nom, md5 = FICHIERS[cle]
    BRUT.mkdir(parents=True, exist_ok=True)
    chemin = BRUT / nom
    if not chemin.exists():
        # Dataverse answers 403 to urllib's default User-Agent.
        requete = urllib.request.Request(url, headers={"User-Agent": "septquatreneuf-modeles"})
        with urllib.request.urlopen(requete) as r:
            chemin.write_bytes(r.read())
    somme = hashlib.md5(chemin.read_bytes()).hexdigest()
    if md5 and somme != md5:
        raise SystemExit(f"{nom}: md5 {somme}, attendu {md5}")
    return chemin, somme


def ecart_type(residus):
    return math.sqrt(sum(r * r for r in residus) / (len(residus) - 1))


def positions(db):
    """ParlGov left_right per party, imputed flag, family, and the two sigmas of design drift-r3."""
    rows = db.execute("""
        select p.id, p.name_short, p.castles_mair, p.huber_inglehart, p.benoit_laver, p.chess,
               v.left_right, f.family_name_short
        from party p join viewcalc_party_position v on v.party_id = p.id
        join view_party f on f.party_id = p.id""").fetchall()
    cm = {r[0]: r[1] for r in db.execute("select id, left_right from external_party_castles_mair where left_right is not null")}
    hi = {r[0]: (r[1] - 1) * 10 / 9 for r in db.execute("select id, left_right from external_party_huber_inglehart where left_right is not null")}
    partis, res_src, controle = {}, [], []
    for pid, nom, c, h, bl, ch, lr, fam in rows:
        if lr is None:
            continue
        sources = [s for s in (cm.get(c), hi.get(h)) if s is not None]
        impute = not any(x not in (None, "") for x in (c, h, bl, ch))
        partis[pid] = {"nom": nom, "pos": lr, "impute": impute, "famille": fam}
        res_src += [s - lr for s in sources]
        if sources and bl in (None, "") and ch in (None, ""):
            controle.append((pid, sum(sources) / len(sources), lr))
    par_famille = defaultdict(list)
    for p in partis.values():
        if not p["impute"]:
            par_famille[p["famille"]].append(p["pos"])
    res_fam = [x - sum(v) / len(v) for v in par_famille.values() if len(v) > 1 for x in v]
    return partis, ecart_type(res_src), ecart_type(res_fam), len(res_src), len(res_fam), controle


def resultats(db, partis):
    """Per country and parliamentary election: shares, coalitions recoded, turnout."""
    elections = db.execute("""
        select e.id, c.name_short, e.date, e.type_id, e.electorate, e.votes_cast
        from election e join country c on c.id = e.country_id
        where e.date >= ? order by c.name_short, e.date""", (DEBUT,)).fetchall()
    lignes = defaultdict(list)
    for rid, eid, pid, share, alliance in db.execute(
            "select id, election_id, party_id, vote_share, alliance_id from election_result"):
        lignes[eid].append((rid, pid, share, alliance))
    historique = defaultdict(list)  # country -> [(date, {party: share}, {joint-list member})], parliament and EP
    for eid, pays, date, typ, _, _ in elections:
        parts = {pid: s for _, pid, s, _ in lignes[eid] if s}
        dans_liste = {pid for _, pid, s, alliance in lignes[eid] if alliance and not s}
        dans_liste |= JOINTES_NON_RELEVEES.get((pays, date), set())
        historique[pays].append((date, parts, dans_liste))
    sortie = defaultdict(list)
    for eid, pays, date, typ, inscrits, votants in elections:
        if typ != PARLEMENT or pays not in PAYS + PAYS_2000:
            continue
        rs = lignes[eid]
        membres = defaultdict(list)
        for _, pid, s, alliance in rs:
            if alliance and not s:
                membres[alliance].append(pid)
        liste, coalitions = [], []
        for rid, pid, s, _ in rs:
            if not s:
                continue
            pos = partis.get(pid, {}).get("pos")
            impute = partis.get(pid, {}).get("impute", False)
            if rid in membres and pos is not None:
                ids = [pid] + membres[rid]
                poids = poids_anterieurs(historique[pays], date, ids)
                # A member with no earlier result of its own, or no position, leaves the weights
                # incomplete: the coalition keeps the carrier's ParlGov position (listed on the model page).
                complet = all(i in partis and (poids.get(i) or i in poids) for i in ids) and any(poids.values())
                if complet:
                    connus = [(i, w) for i, w in poids.items() if w]
                    tot = sum(w for _, w in connus)
                    pos = sum(partis[i]["pos"] * w for i, w in connus) / tot
                    impute = sum(w for i, w in connus if partis[i]["impute"]) / tot > 0.5
                else:
                    poids = {}
                coalitions.append({"porteur": pid, "membres": ids, "poids": poids, "pos": pos, "repli": not complet,
                                   "membresPos": {i: partis[i]["pos"] for i in ids if i in partis}})
            liste.append({"id": pid, "nom": partis.get(pid, {}).get("nom", str(pid)), "part": s, "pos": pos, "impute": impute})
        sortie[pays].append({"date": date, "participation": round(votants / inscrits, 4) if inscrits and votants else None,
                             "partis": liste, "coalitions": coalitions})
    return sortie


def poids_anterieurs(hist, date, ids):
    """Each member's share at the most recent earlier election (parliament or EP) where it ran.

    A member that ran there inside a joint list takes no weight of its own: its votes are in the
    joint list's row (design drift-r2, Coalitions)."""
    poids = {}
    for i in ids:
        for d, parts, dans_liste in reversed([h for h in hist if h[0] < date]):
            if i in dans_liste:
                poids[i] = 0  # inside a joint list: no weight of its own, weights still complete
                break
            if parts.get(i):
                poids[i] = parts[i]
                break
    return poids


def total_regions(chemin, colonne_nuance, exprimes="Exprimés"):
    lus = list(csv.reader(open(chemin, encoding="utf-8"), delimiter=";"))
    entete, voix, total = lus[0], Counter(), 0
    for ligne in lus[1:]:
        d = dict(zip(entete, ligne))
        total += int(d[exprimes])
        for i in range(1, 100):
            n = d.get(f"{colonne_nuance} {i}")
            if n:
                voix[n] += int(d[f"Voix {i}"])
    return voix, total


def france_2024(partis):
    leg, exp = total_regions(telecharger("leg2024")[0], "Nuance candidat")
    eu, exp_eu = total_regions(telecharger("eu2024")[0], "Libellé abrégé de liste")
    inscrits_votants = lire_participation(telecharger("leg2024")[0])
    groupes = Counter()
    for nuance, v in leg.items():
        groupes[NUANCES_2024[nuance]] += v
    liste, coalitions = [], []
    for cle, v in groupes.items():
        part = round(100 * v / exp, 2)
        if cle in COALITIONS_2024:
            membres = COALITIONS_2024[cle]
            poids = {pid: (100 * eu[lst] / exp_eu if lst else 1.0) for lst, pid in membres.items()}
            tot = sum(poids.values())
            pos = sum(partis[p]["pos"] * w for p, w in poids.items()) / tot
            impute = sum(w for p, w in poids.items() if partis[p]["impute"]) / tot > 0.5
            coalitions.append({"porteur": cle, "membres": list(poids), "poids": poids, "pos": pos,
                               "membresPos": {p: partis[p]["pos"] for p in poids}})
            liste.append({"id": cle, "nom": cle, "part": part, "pos": pos, "impute": impute})
        else:
            p = partis.get(cle) if cle else None
            liste.append({"id": cle or "sans", "nom": p["nom"] if p else "sans position", "part": part,
                          "pos": p["pos"] if p else None, "impute": p["impute"] if p else False})
    return {"date": "2024-06-30", "participation": inscrits_votants, "partis": liste, "coalitions": coalitions, "source": "interieur2024"}


def lire_participation(chemin):
    lus = list(csv.reader(open(chemin, encoding="utf-8"), delimiter=";"))
    entete = lus[0]
    ins = sum(int(dict(zip(entete, l))["Inscrits"]) for l in lus[1:])
    vot = sum(int(dict(zip(entete, l))["Votants"]) for l in lus[1:])
    return round(vot / ins, 4)


def main():
    chemin, md5 = telecharger("parlgov")
    db = sqlite3.connect(chemin)
    partis, s_src, s_fam, n_src, n_fam, controle = positions(db)
    series = resultats(db, partis)
    series["FRA"].append(france_2024(partis))
    md5s = {k: telecharger(k)[1] for k in FICHIERS}
    donnees = {
        "pays": PAYS, "pays2000": PAYS_2000, "md5": md5s,
        "sigma": {"src": s_src, "fam": s_fam, "nSrc": n_src, "nFam": n_fam},
        "controleRescale": controle,
        "series": series,
    }
    SORTIE.write_text("// Généré par derive/extraire.py depuis ParlGov Release 2024 et le ministère de l'Intérieur. Ne pas éditer à la main.\n"
                      f"export const DERIVE = {json.dumps(donnees, ensure_ascii=False, separators=(",", ":"))};\n")
    print(f"sigma src {s_src:.3f} (n {n_src}), sigma fam {s_fam:.3f} (n {n_fam}), {sum(len(v) for v in series.values())} élections")


if __name__ == "__main__":
    main()
