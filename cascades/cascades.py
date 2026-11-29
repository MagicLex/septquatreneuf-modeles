"""Cascade measures of true and false rumours on Twitter, from two public datasets.

Downloads Twitter15/16 (Ma, Gao, Wong, ACL 2017) and PHEME (Zubiaga et al., CC BY 4.0),
checks each archive against its sha256, and writes data/cascades.js: one row per cascade
with its label, size, depth, structural virality and the minutes it took to reach 10 and
50 nodes. No tweet ID, user ID or text is written. Standard library only. Run from modeles/:
    python3 cascades/cascades.py
    python3 cascades/cascades.py twitter1516=rumdetect2017.zip pheme=PHEME_veracity.tar.bz2
"""
import ast
import io
import json
import tarfile
import urllib.request
import zipfile
from collections import defaultdict
from datetime import datetime
from hashlib import sha256
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "data" / "cascades.js"

SOURCES = {
    "twitter1516": {
        "titre": "Twitter15 et Twitter16, Ma, Gao, Wong, « Detect Rumors in Microblog Posts Using Propagation Structure via Kernel Learning », ACL 2017",
        "nom": "Twitter15/16", "auteurs": "Ma, Gao, Wong", "venue": "ACL", "annee": 2017,
        "url": "https://www.dropbox.com/s/7ewzdrbelpmrnxu/rumdetect2017.zip?dl=1",
        "sha256": "57059e5a0317280b84d60a189c8d8aa5a0beaf811679e2cbd1c97dee5d265156",
        "licence": "aucun fichier de licence ; le README renvoie aux conditions de Twitter pour le contenu des tweets",
        "nature": "arbres de retweets, délais en minutes",
    },
    "pheme": {
        "titre": "PHEME dataset for Rumour Detection and Veracity Classification, Zubiaga et al., figshare, 2018",
        "nom": "PHEME", "auteurs": "Zubiaga et al.", "venue": "figshare", "annee": 2018,
        "url": "https://ndownloader.figshare.com/files/11767817",
        "sha256": "079f6ffdbc0b367399262f101774372e5d19dd8278c33d6c97a84461a9bc58dd",
        "licence": "CC BY 4.0",
        "nature": "fils de réponses, horodatés",
    },
}
COLONNES = ["verite", "taille", "profondeur", "viralite", "t10", "t50"]
ANOMALIES = {"noeuds": 0, "noeudsAvantSource": 0, "cascadesAvecNoeudAvantSource": 0}


def telecharger(source, local=None):
    """The archive, from `local` if given (a copy already downloaded), else from its URL,
    three tries. Either way it must match the pinned sha256."""
    if local:
        octets = Path(local).read_bytes()
    else:
        for essai in range(3):
            try:
                with urllib.request.urlopen(source["url"], timeout=300) as r:
                    octets = r.read()
                break
            except OSError:
                if essai == 2:
                    raise
    empreinte = sha256(octets).hexdigest()
    if empreinte != source["sha256"]:
        raise SystemExit(f"{source['url']}: sha256 {empreinte}, attendu {source['sha256']}")
    return octets


def mesures(enfants, racine, temps):
    """Size, depth, structural virality (mean distance between two nodes, Goel et al. 2016)
    and minutes to reach 10 and 50 nodes, over the nodes reachable from the root."""
    profondeur = {racine: 0}
    ordre = [racine]
    for n in ordre:
        for e in enfants[n]:
            if e not in profondeur:
                profondeur[e] = profondeur[n] + 1
                ordre.append(e)
    n = len(ordre)
    sous = {}
    for v in reversed(ordre):
        sous[v] = 1 + sum(sous[e] for e in enfants[v] if e in sous)
    # Wiener index of a tree: each edge above v is crossed by sous[v] * (n - sous[v]) pairs.
    wiener = sum(sous[v] * (n - sous[v]) for v in ordre if v != racine)
    viralite = 2 * wiener / (n * (n - 1)) if n > 1 else 0.0
    # Twitter15/16 dates some nodes before their source: kept in the structure, left out of
    # the delays, and counted in ANOMALIES.
    avant = sum(1 for v in ordre if v in temps and temps[v] < 0)
    ANOMALIES["noeudsAvantSource"] += avant
    ANOMALIES["cascadesAvecNoeudAvantSource"] += avant > 0
    ANOMALIES["noeuds"] += len(ordre)
    delais = sorted(temps[v] for v in ordre if v in temps and temps[v] >= 0)
    seuil = lambda k: round(delais[k - 1], 2) if len(delais) >= k else None
    return [n, max(profondeur.values()), round(viralite, 4), seuil(10), seuil(50)]


def twitter1516(octets):
    archive = zipfile.ZipFile(io.BytesIO(octets))
    vus, lignes = set(), []
    for jeu in ("twitter15", "twitter16"):
        base = f"rumor_detection_acl2017/{jeu}"
        for ligne in archive.read(f"{base}/label.txt").decode().split("\n"):
            if not ligne.strip():
                continue
            verite, tid = ligne.strip().split(":")
            # The two sets share source tweets: each cascade counts once.
            if verite not in ("true", "false") or tid in vus:
                continue
            vus.add(tid)
            enfants, temps, noeuds, racine = defaultdict(list), {}, set(), None
            for arete in archive.read(f"{base}/tree/{tid}.txt").decode().split("\n"):
                if "->" not in arete:
                    continue
                a, b = (ast.literal_eval(x) for x in arete.split("->"))
                if a[0] == "ROOT":
                    racine = (b[0], b[1])
                    temps[racine] = 0.0
                    noeuds.add(racine)
                    continue
                parent, enfant = (a[0], a[1]), (b[0], b[1])
                # A user appears once: a repeated node or a self-loop adds no reach.
                if enfant in noeuds or enfant == parent:
                    continue
                noeuds.update((parent, enfant))
                enfants[parent].append(enfant)
                temps[enfant] = float(b[2])
            lignes.append([verite] + mesures(enfants, racine, temps))
    return lignes


def verite_pheme(annotation):
    """The dataset's own rule (convert_veracity_annotations.py, figshare file 11767946)."""
    m, v = annotation.get("misinformation"), annotation.get("true")
    if m is not None and v is not None:
        return {(0, 0): None, (0, 1): "true", (1, 0): "false"}.get((int(m), int(v)))
    if m is not None:
        return "false" if int(m) == 1 else None
    return None


def pheme(octets):
    # Named .tar.bz2 on figshare, but gzip inside (its md5 matches figshare's).
    # One pass in archive order: reading members out of order re-decompresses the stream.
    archive = tarfile.open(fileobj=io.BytesIO(octets), mode="r|*")
    annotations, structures, heures = {}, {}, defaultdict(dict)
    for m in archive:
        if not m.isfile() or "/rumours/" not in m.name or m.name.rpartition("/")[2].startswith("."):
            continue
        dossier, _, nom = m.name.rpartition("/")
        if nom == "annotation.json":
            annotations[dossier] = json.load(archive.extractfile(m))
        elif nom == "structure.json":
            structures[dossier] = json.load(archive.extractfile(m))
        elif nom.endswith(".json") and dossier.endswith(("/source-tweets", "/reactions")):
            t = json.load(archive.extractfile(m))["created_at"]
            heures[dossier.rsplit("/", 1)[0]][nom[:-5]] = datetime.strptime(t, "%a %b %d %H:%M:%S %z %Y")
    lignes = []
    for dossier in sorted(annotations):
        verite = verite_pheme(annotations[dossier])
        if verite is None or dossier not in structures:
            continue
        structure = structures[dossier]
        racine = next(iter(structure))
        enfants = defaultdict(list)
        pile = [(racine, structure[racine])]
        while pile:
            parent, sous = pile.pop()
            if isinstance(sous, dict):
                for enfant, suite in sous.items():
                    enfants[parent].append(enfant)
                    pile.append((enfant, suite))
        h = heures[dossier]
        if racine not in h:
            continue
        temps = {k: (v - h[racine]).total_seconds() / 60 for k, v in h.items()}
        lignes.append([verite] + mesures(enfants, racine, temps))
    return lignes


def main(locaux={}):
    corpus, anomalies = {}, {}
    for nom, lire in (("twitter1516", twitter1516), ("pheme", pheme)):
        ANOMALIES.update(noeuds=0, noeudsAvantSource=0, cascadesAvecNoeudAvantSource=0)
        corpus[nom] = lire(telecharger(SOURCES[nom], locaux.get(nom)))
        anomalies[nom] = dict(ANOMALIES)
    donnees = {"sources": SOURCES, "colonnes": COLONNES, "anomalies": anomalies, "corpus": corpus}
    SORTIE.write_text(
        "// Écrit par cascades/cascades.py. Ne pas modifier à la main.\n"
        f"export const CASCADES = {json.dumps(donnees, ensure_ascii=False, separators=(',', ':'))};\n"
    )


if __name__ == "__main__":
    import sys
    # Optional: twitter1516=<zip> pheme=<tar.bz2>, copies already on disk.
    main(dict(a.split("=", 1) for a in sys.argv[1:]))
