# Télécharge les séries du poids de la France dans le monde (models/poids.js) et écrit data/poids-series.js.
# uv venv -p 3.12 .venv-poids && uv pip install -p .venv-poids/bin/python -r scripts/poids/requirements.txt
# .venv-poids/bin/python scripts/poids/series.py
# Le site et les tests ne lisent que le module écrit : relancer ce script change les chiffres publiés.

import csv, datetime, gzip, io, json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

import openpyxl

DATA = Path(__file__).resolve().parents[2] / "data"
SORTIE, COUPES = DATA / "poids-series.js", DATA / "poids-coupes.js"
DEBUT = 1960

# Les dix lignes de l'article : neuf pays et l'UE à 27 (composition actuelle, toutes les années).
PAYS = {"FRA": "France", "DEU": "Allemagne", "GBR": "Royaume-Uni", "ITA": "Italie", "ESP": "Espagne", "RUS": "Russie", "USA": "États-Unis", "CHN": "Chine", "IND": "Inde"}
UE27 = "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split()
BALTES = {"EST", "LVA", "LTU"}
# Maddison garde l'URSS, la Tchécoslovaquie et la Yougoslavie à côté de leurs États successeurs, toutes les années :
# le total mondial prend les trois ensembles et jamais leurs successeurs.
SUCCESSEURS = set("ARM AZE BLR EST GEO KAZ KGZ LVA LTU MDA RUS TJK TKM UKR UZB CZE SVK BIH HRV MKD MNE SRB SVN".split())
# FMI, Perspectives de l'économie mondiale, octobre 2020, annexe statistique, tableau D, colonne « Fuel » (p. 122).
CARBURANTS = "BRN TLS RUS ECU TTO VEN DZA AZE BHR IRN IRQ KAZ KWT LBY OMN QAT SAU TKM ARE YEM AGO TCD COG GNQ GAB NGA SSD".split()

URL = {
    "wpp": "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_TotalPopulationBySex.csv.gz",
    "maddison": "https://dataverse.nl/api/access/datafile/421302",
    "pwt": "https://www.rug.nl/ggdc/docs/pwt100.xlsx",
    "sipri": "https://www.sipri.org/sites/default/files/SIPRI-Milex-data-1949-2025_v1.2.xlsx",
    "weo": "https://www.imf.org/external/datamapper/api/v1/PPPSH",
    "wdi": "https://api.worldbank.org/v2/country/{}/indicator/NE.EXP.GNFS.CD?format=json&per_page=2000&date=1960:2030",
    "nir": "https://www.insee.fr/fr/statistiques/{}?sommaire=3281778",
}
SOURCES = {
    "wpp": {"titre": "Nations unies, World Population Prospects 2024, population totale au 1er juillet, estimations", "url": URL["wpp"]},
    "maddison": {"titre": "Maddison Project Database 2023 (Bolt et van Zanden), PIB par habitant en dollars internationaux de 2011 et population", "url": "https://www.rug.nl/ggdc/historicaldevelopment/maddison/releases/maddison-project-database-2023"},
    "pwt": {"titre": "Penn World Table 10.0 (Feenstra, Inklaar, Timmer, American Economic Review, 2015), PIB réel aux PPA côté dépense (rgdpe) et population", "url": URL["pwt"]},
    "sipri": {"titre": "SIPRI Military Expenditure Database 1949-2025, version 1.2, dollars constants de 2024", "url": "https://www.sipri.org/databases/milex"},
    "weo": {"titre": "FMI, World Economic Outlook, octobre 2026, part du PIB mondial aux parités de pouvoir d'achat (PPPSH)", "url": "https://www.imf.org/external/datamapper/PPPSH@WEO"},
    "wdi": {"titre": "Banque mondiale, World Development Indicators, exportations de biens et services en dollars courants (NE.EXP.GNFS.CD)", "url": "https://data.worldbank.org/indicator/NE.EXP.GNFS.CD"},
    "carburants": {"titre": "FMI, World Economic Outlook, octobre 2020, annexe statistique, tableau D, pays exportateurs de carburants, p. 122", "url": "https://www.imf.org/-/media/files/publications/weo/2020/october/english/statapp.pdf"},
    "nir": {"titre": "Insee, Indicateurs de richesse nationale (loi n° 2015-411), rapport 2024", "url": "https://www.insee.fr/fr/statistiques/3281778?sommaire=3281778"},
    "pst": {"titre": "Patel, Sandefur et Subramanian, « The new era of unconditional convergence », Journal of Development Economics 152, 2021 (document de travail CGD, 23 février 2021)", "url": "https://www.cgdev.org/publication/new-era-unconditional-convergence"},
}


# L'API du FMI refuse un User-Agent de navigateur ; Insee et le SIPRI refusent Python-urllib.
def get(url):
    ua = "curl/8.7.1" if "imf.org" in url else "Mozilla/5.0"
    req = urllib.request.Request(url, headers={"User-Agent": ua})
    for essai in range(4):
        try:
            return urllib.request.urlopen(req, timeout=180).read()
        except Exception as e:
            print(f"{url} : {e}, essai {essai + 1}", file=sys.stderr)
            if essai == 3:
                raise
            time.sleep(10 * 2 ** essai)


def classeur(url):
    return openpyxl.load_workbook(io.BytesIO(get(url)), read_only=True, data_only=True)


def nombre(x):
    return x if isinstance(x, (int, float)) and not isinstance(x, bool) else None


def population():
    """WPP 2024 : estimations seulement (jusqu'à 2023), en milliers. Monde : LocID 900."""
    out, fin = {}, 0
    with gzip.open(io.BytesIO(get(URL["wpp"])), "rt", encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            if r["Variant"] != "Medium":
                continue
            an = int(r["Time"])
            if an < DEBUT or an > 2023:
                continue
            code = "WLD" if r["LocID"] == "900" else r["ISO3_code"]
            if code == "WLD" or code in PAYS or code in UE27:
                out.setdefault(code, {})[an] = float(r["PopTotal"])
                fin = max(fin, an)
    ue = {a: sum(out[c][a] for c in UE27) for a in range(DEBUT, fin + 1)}
    res = {c: sorted(out[c].items()) for c in ["WLD", *PAYS]}
    res["UE27"] = sorted(ue.items())
    return {c: [[a, round(v, 1)] for a, v in s] for c, s in res.items()}


def maddison():
    wb = classeur(URL["maddison"])
    pib, popm, pays = {}, {}, {}
    for r in list(wb["Full data"].iter_rows(values_only=True))[1:]:
        code, _, _, an, gdppc, pop = r[:6]
        if an is None or an < DEBUT or nombre(gdppc) is None or nombre(pop) is None:
            continue
        pib.setdefault(code, {})[an] = gdppc * pop / 1e6  # Md$ de 2011 (pop en milliers)
        popm.setdefault(code, {})[an] = pop
        pays.setdefault(code, []).append([an, round(gdppc), round(pop)])
    fin = max(a for s in pib.values() for a in s)
    monde = {a: sum(s[a] for c, s in pib.items() if c not in SUCCESSEURS and a in s) for a in range(DEBUT, fin + 1)}
    nmonde = {a: sum(1 for c, s in pib.items() if c not in SUCCESSEURS and a in s) for a in range(DEBUT, fin + 1)}
    popmonde = {a: sum(s[a] for c, s in popm.items() if c not in SUCCESSEURS and a in s) for a in range(DEBUT, fin + 1)}

    # Les pays baltes entrent dans l'UE27 à partir de la première année d'où leurs trois séries sont continues.
    baltes = max(min(a for a in range(DEBUT, fin + 1) if all(b in pib[c] for b in range(a, fin + 1))) for c in BALTES)

    def ue(a):
        membres = [c for c in UE27 if c not in ("CZE", "SVK") and not (c in BALTES and a < baltes)]
        return sum(pib[c][a] for c in membres) + pib["CSK"][a]

    res = {"WLD": [[a, round(monde[a], 1)] for a in sorted(monde)]}
    for c in PAYS:
        res[c] = [[a, round(v, 1)] for a, v in sorted(pib[c].items())]
    res["UE27"] = [[a, round(ue(a), 1)] for a in range(DEBUT, fin + 1)]
    poidsBaltes = sum(pib[c][baltes] for c in BALTES) / ue(baltes)
    monde2022 = None
    for r in wb["Regional data"].iter_rows(values_only=True):
        if r and r[0] == 2022:
            monde2022 = r[9]
    # Tous les pays avec leur PIB par habitant et leur population (milliers), ensembles disparus compris :
    # le rang les prend avant 1992, la convergence (R2) les laisse de côté.
    coupe = pays
    return res, {"paysMonde": nmonde, "popMonde": [[a, round(popmonde[a], 1)] for a in sorted(popmonde)], "baltes": {"debut": baltes, "partUE27": round(poidsBaltes, 5)}, "mondeParHabitant2022": monde2022, "fin": fin}, coupe


def pwt():
    """Coupe 2000-2019 de PST : rgdpe et pop (millions) pour chaque pays présent les deux années."""
    ws = classeur(URL["pwt"])["Data"]
    lignes = ws.iter_rows(values_only=True)
    t = next(lignes)
    i = {k: t.index(k) for k in ("countrycode", "year", "rgdpe", "pop")}
    v = {}
    for r in lignes:
        if r[i["year"]] in (2000, 2019) and nombre(r[i["rgdpe"]]) and nombre(r[i["pop"]]):
            v.setdefault(r[i["countrycode"]], {})[r[i["year"]]] = (r[i["rgdpe"]], r[i["pop"]])
    return [[c, x[2000][0], x[2019][0], x[2000][1], x[2019][1]] for c, x in sorted(v.items()) if len(x) == 2]


def sipri():
    wb = classeur(URL["sipri"])
    noms = {"France": "FRA", "Germany": "DEU", "United Kingdom": "GBR", "Italy": "ITA", "Spain": "ESP", "Russia": "RUS", "United States of America": "USA", "China": "CHN", "India": "IND"}
    ue_noms = {"Austria": "AUT", "Belgium": "BEL", "Bulgaria": "BGR", "Croatia": "HRV", "Cyprus": "CYP", "Czechia": "CZE", "Denmark": "DNK", "Estonia": "EST", "Finland": "FIN", "France": "FRA", "Germany": "DEU", "Greece": "GRC", "Hungary": "HUN", "Ireland": "IRL", "Italy": "ITA", "Latvia": "LVA", "Lithuania": "LTU", "Luxembourg": "LUX", "Malta": "MLT", "Netherlands": "NLD", "Poland": "POL", "Portugal": "PRT", "Romania": "ROU", "Slovakia": "SVK", "Slovenia": "SVN", "Spain": "ESP", "Sweden": "SWE"}
    rows = list(wb["Constant (2024) US$"].iter_rows(values_only=True))
    tete = next(r for r in rows if r and r[0] == "Country")
    ans = {j: a for j, a in enumerate(tete) if isinstance(a, int)}
    pays = {}
    for r in rows:
        if r and r[0] in {**noms, **ue_noms}:
            pays[r[0]] = {a: r[j] for j, a in ans.items() if nombre(r[j]) is not None and a >= DEBUT}
    res = {noms[n]: sorted(pays[n].items()) for n in noms}
    tous = [a for a in sorted(ans.values()) if a >= DEBUT and all(a in pays[n] for n in ue_noms)]
    res["UE27"] = [(a, sum(pays[n][a] for n in ue_noms)) for a in tous]
    reg = list(wb["Regional totals"].iter_rows(values_only=True))
    tr = next(r for r in reg if r and any(isinstance(x, int) and x >= 1988 for x in r[1:]) and r[0] in (None, "Region", ""))
    ansr = {j: a for j, a in enumerate(tr) if isinstance(a, int)}
    monde = next(r for r in reg if r and r[0] == "World")
    # Le total mondial est en Md$ ; la dernière colonne est en dollars de l'année : elle est laissée de côté.
    dern = max(ansr.values())
    res["WLD"] = [(a, monde[j] * 1000) for j, a in sorted(ansr.items(), key=lambda x: x[1]) if nombre(monde[j]) is not None and a < dern]
    return {c: [[a, round(v, 1)] for a, v in s] for c, s in res.items()}


def weo():
    v = json.loads(get(URL["weo"] + "/" + "/".join([*PAYS, "EU"])))["values"]["PPPSH"]
    # Édition d'octobre 2026 : 2025 est la dernière année observée, la suite est une prévision.
    return {("UE27" if c == "EU" else c): [[int(a), x] for a, x in sorted(s.items()) if int(a) <= 2025] for c, s in v.items() if c in PAYS or c == "EU"}


def wdi():
    codes = {**{c: c for c in PAYS}, "EUU": "UE27", "WLD": "WLD"}
    d = json.loads(get(URL["wdi"].format(";".join(codes))))
    res = {}
    for x in d[1]:
        if x["value"] is not None:
            res.setdefault(codes[x["countryiso3code"] or x["country"]["id"]], []).append([int(x["date"]), round(x["value"] / 1e9, 2)])
    return {c: sorted(v) for c, v in res.items()}


# Les dix indicateurs, dans l'ordre du rapport. Pour chacun : page Insee, titre de la ligne du tableau de synthèse
# et ligne France à y lire, puis où lire la série annuelle dans le tableau 1 du fichier de l'indicateur :
# ("lignes", en-tête de colonne) quand les années sont en lignes, ("colonnes", début de ligne, rang) quand elles sont en colonnes.
NIR = [
    ("emploi", 3281596, "1. Taux d'emploi", ["France"], ("lignes", 1), "%", "Taux d'emploi des 15-64 ans"),
    ("recherche", 3281637, "2. Dépense de recherche", ["France"], ("lignes", 1), "% du PIB", "Dépense de recherche"),
    ("dette", 3281639, "3. Dette publique", ["France"], ("colonnes", "France\xa0: dette publique", 0), "% du PIB", "Dette publique au sens de Maastricht"),
    ("sante", 3281641, "4. Espérance de vie en bonne santé", ["Hommes", "Femmes"], ("colonnes", None, 1), "ans", "Espérance de vie en bonne santé à la naissance"),
    ("satisfaction", 3281675, "5. Satisfaction", ["France"], ("lignes", 7), "sur 10", "Satisfaction dans la vie"),
    ("inegalites", 3281677, "6. Inégalités", ["France"], ("lignes", 1), "", "Rapport entre les revenus des 20 % les plus aisés et des 20 % les plus modestes (S80/S20)"),
    ("pauvrete", 3281679, "7. Taux de pauvreté", ["France"], ("lignes", 6), "%", "Taux de pauvreté en conditions de vie"),
    ("sorties", 3281681, "8. Éducation", ["France"], ("colonnes", "Ensemble", 0), "% des 18-24 ans", "Sorties précoces du système scolaire"),
    ("carbone", 3281683, "9. Émission", ["France"], ("colonnes", "Empreinte carbone par person", 0), "t éq. CO2 par habitant", "Empreinte carbone"),
    ("sols", 3281689, "10. Artificialisation", ["France"], ("colonnes", "Sols artificialisés", 0), "% du territoire", "Part du territoire artificialisé"),
]


def valeur(x):
    if nombre(x) is not None:
        return float(x)
    if isinstance(x, str):
        m = re.match(r"^\s*(\d+(?:[.,]\d+)?)", x)
        return float(m.group(1).replace(",", ".")) if m else None
    return None


def an(x):
    v = valeur(x)
    return int(v) if v is not None and 1900 < v < 2100 and float(v).is_integer() else None


def annuelle(ws, lecture, ligne):
    """Série annuelle du tableau 1 : {année: valeur}."""
    rows = [list(r) for r in ws.iter_rows(values_only=True)]
    if lecture[0] == "lignes":
        return {an(r[0]): valeur(r[lecture[1]]) for r in rows if r and an(r[0]) and valeur(r[lecture[1]]) is not None}
    tete = next(r for r in rows if sum(1 for x in r[1:] if an(x)) > 3)
    ans = {j: an(x) for j, x in enumerate(tete) if j and an(x)}
    debut = lecture[1] or ligne
    trouvees = [r for r in rows if isinstance(r[0], str) and r[0].strip().startswith(debut)]
    r = trouvees[lecture[2]]
    return {a: valeur(r[j]) for j, a in ans.items() if valeur(r[j]) is not None}


def nir():
    """Pour chaque indicateur de tête, la série France du rapport : la série annuelle du fichier de l'indicateur,
    précédée des valeurs plus anciennes du tableau de synthèse quand, sur les années communes, les deux concordent
    à 0,1 près (même définition) ; sinon la série annuelle seule, et le motif est gardé."""
    page = get(URL["nir"].format(3281635)).decode("utf-8")
    fs = re.search(r'fichier/3281635/[^"]+?\.xlsx', page).group(0)
    synth = openpyxl.load_workbook(io.BytesIO(get("https://www.insee.fr/fr/statistiques/" + urllib.parse.quote(fs))), read_only=True, data_only=True)
    lignes = [list(r) for r in synth["Tableau 1"].iter_rows(values_only=True)]
    tete = next(r for r in lignes if r and r[1] == 1995)
    colonnes = {j: a for j, a in enumerate(tete) if isinstance(a, int)}
    out = []
    for cle, page_id, titre, noms, lecture, unite, nom in NIR:
        i = next(k for k, r in enumerate(lignes) if isinstance(r[0], str) and r[0].strip().startswith(titre))
        synthese = {}
        for r in lignes[i + 1:i + 8]:
            lab = (r[0] or "").strip()
            for n in noms:
                if lab.startswith(n) and n not in synthese:
                    synthese[n] = {colonnes[j]: valeur(r[j]) for j in colonnes if valeur(r[j]) is not None}
        pid = get(URL["nir"].format(page_id)).decode("utf-8")
        f = "https://www.insee.fr/fr/statistiques/" + urllib.parse.quote(re.search(rf'fichier/{page_id}/[^"]+?\.xlsx', pid).group(0))
        wb = openpyxl.load_workbook(io.BytesIO(get(f)), read_only=True, data_only=True)
        ws = next(w for w in wb.worksheets if w.title.strip().replace("_", " ") == "Tableau 1")
        series, raccord = {}, {}
        for n in noms:
            lect = lecture if cle != "sante" else ("colonnes", n, 1)
            detail = annuelle(ws, lect, n)
            commun = [a for a in detail if a in synthese[n]]
            ecart = max((abs(detail[a] - synthese[n][a]) for a in commun), default=None)
            debut = min(detail)
            if ecart is not None and ecart <= 0.1:
                avant = {a: v for a, v in synthese[n].items() if a < debut}
                raccord[n] = {"synthese": sorted(avant), "ecartMax": round(ecart, 3)}
            else:
                avant = {}
                raccord[n] = {"synthese": [], "ecartMax": None if ecart is None else round(ecart, 3), "annees": commun}
            series[n] = [[a, round(v, 3)] for a, v in sorted({**avant, **detail}.items())]
        out.append({"cle": cle, "nom": nom, "unite": unite, "fichier": f, "page": URL["nir"].format(page_id), "series": series, "raccord": raccord})
    return out


def main():
    pop = population()
    pib, madd, coupe = maddison()
    donnees = {
        "telecharge": datetime.date.today().isoformat(),
        "sources": SOURCES,
        "pays": {**PAYS, "UE27": "Union européenne à 27"},
        "population": pop,
        "pib": pib,
        "maddison": madd,
        "maddisonLignes": {c: coupe[c] for c in PAYS},
        "pppsh": weo(),
        "exportations": wdi(),
        "militaire": sipri(),
        "nir": nir(),
    }
    # Les coupes par pays ne servent qu'à la convergence et au rang : un module à part, que les pages ne chargent pas.
    coupes = {"carburants": CARBURANTS, "maddisonPays": coupe, "pwt": pwt()}
    tete = "// Généré par scripts/poids/series.py. Ne pas éditer à la main.\n"
    SORTIE.write_text(tete + "export const POIDS = " + json.dumps(donnees, ensure_ascii=False, separators=(",", ":")) + ";\n")
    COUPES.write_text(tete + "export const COUPES = " + json.dumps(coupes, ensure_ascii=False, separators=(",", ":")) + ";\n")
    for f in (SORTIE, COUPES):
        print(f, f.stat().st_size)


if __name__ == "__main__":
    main()
