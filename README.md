# 749 · modèles

Les modèles et les données derrière chaque chiffre publié par 749. Node 20, aucune dépendance.

```sh
node --test
```

| Fichier | Rôle | Sources |
|---|---|---|
| `data/programmes.js` | Programmes chiffrés, constantes France | Voir `SOURCES` dans le fichier |
| `data/multiplicateurs.js` | Réponse du solde public et du PIB par instrument, à 1, 2, 3, 5 et 10 ans | Insee et DG Trésor, Mésange 2017 (G2017/04) ; bande Insee 2024-07 |
| `data/fonctionpublique.js` | Point d'indice, rémunérations publiques, enseignants, classes | Sénat (fiche d'impact), DGAFP, Insee, PLF 2027, PLFSS 2027, DEPP ; voir `SOURCES` |
| `data/themes.js` | Dépense publique 2024 par groupe COFOG, thèmes politiques, postes transversaux, dépenses fiscales | Insee, tableau 3.301 ; DREES, RAP 2024, jaunes PLF ; voir `SOURCES` dans `data/programmes.js` |
| `models/statique.js` | Solde sans effet sur l'activité, ramené par habitant | Insee |
| `models/uniforme.js` | Multiplicateur unique | |
| `models/montecarlo.js` | Effet de chaque mesure sur le solde public par instrument Mésange, 10 000 tirages, graine 749 | Mésange 2017 |
| `models/tva.js` | Gain d'un foyer à une baisse de TVA sur l'énergie | Taux : `data/fiscalite.js` |
| `models/smic.js`, `data/smic-entrees.json` | Gain d'un foyer au Smic à 1 600 € net (NFP), par ménage et temps de travail : salaire net, prime d'activité, RSA, aide au logement, prestations familiales, impôt | `data/smic.js`, produit par `openfisca/smic.py` ; voir `sources` dans `data/smic-entrees.json` |
| `models/fiscalite.js` | Coût 2027 de la TVA sur l'énergie (RN), de l'AAH au Smic du NFP, de la fin de la flat tax (NFP), en fourchette | `data/fiscalite.js`, produit par `openfisca/chiffrer.py` |
| `data/fiscalite-entrees.json` | Entrées du chiffrage fiscal : cellules DGFiP, AAH DREES, TVA SDES, revalorisations RESF 2027, chiffres Montaigne pour comparaison | Voir `sources` dans le fichier |
| `models/fonctionpublique.js` | Coût du point d'indice en 2027 par versant, classes sous 19 élèves, coûts unitaires enseignant et soignant | Fiche d'impact 2023 portée en 2027 |
| `models/retraites.js`, `data/retraites.js` | Coût 2027 d'une mesure de retraite de tout parti (`cout(p)` : âge légal, durée, minimum contributif, Aspa, revalorisation, cotisations), pour le système de retraite et les finances publiques : lignes RN et NFP de 2024 (`mesures()`), partis d'aujourd'hui (`lignesPartis()`) | COR, Drees, étude d'impact PLFRSS 2023, Cour des comptes, Cnav, DSS, Insee, voir `SOURCES_RETRAITES` |
| `models/economiesrn.js`, `data/economiesrn.js` | Économies 2027 du RN : RSA après 5 ans de travail, AME remplacée par une aide d'urgence vitale, privatisation de l'audiovisuel public | Drees, Cnaf, Sénat (PLF 2027), rapport Évin-Stefanini ; voir `SOURCES_ECONOMIES_RN` |
| `models/servicespublics.js`, `data/servicespublics.js` | Coût 2027 des services publics du NFP : gratuité de l'école, garantie d'autonomie, 500 000 places en crèche, culture à 1 % du PIB et sport à 1 % du budget de l'État | DEPP, HCFEA, Insee, Drees, Onape, Cour des comptes, COFOG, PLF 2027 ; voir `SOURCES_SERVICES_PUBLICS` |
| `models/ukraine.js`, `data/ukraine.js` | Ce que la France donne à l'Ukraine : coût budgétaire 2024, cumuls officiels par type, part via l'UE, comparaison entre pays | RAP 2024 Défense, Sénat, ministère des Armées, MEAE, DG Trésor, jaune UE, règlement (UE) 2024/792 ; comparaison seule : Kiel Institute, version 31 ; voir `SOURCES_UKRAINE` |
| `models/fraude-sociale.js`, `data/fraude-sociale.js` | Fraude sociale estimée, détectée et recouvrée par branche, erreurs à part, taux par prestation ; montants refaits à partir des taux et bases publiés, totaux et hausses vérifiés, quatre incohérences des sources tranchées ; aucune valeur par nationalité | Cour des comptes (certification 2022 à 2025, rapports de septembre 2020 et mai 2025), Cnaf, Cnam, Cnav, HCFiPS 2024 et 2026 ; voir `SOURCES_FRAUDE_SOCIALE` |
| `models/dette.js`, `data/dette.js`, `data/dette-series.js` | Trajectoire du ratio de dette publique, solde primaire stabilisant, incertitude par VAR(4) et bootstrap (BdF WP 1019 reconstruit), trois scénarios, choc de taux | Insee, DG Trésor (Rapport dette PLF 2027), Cour des comptes, AFT, HCFP ; taux : BCE (10 ans, Banque de France) et OCDE (3 mois) ; voir `SOURCES_DETTE` |
| `models/cascades.js`, `data/cascades.js` | Le faux et le vrai sur Twitter : taille, profondeur, viralité structurelle, délai ; écart brut et écart à taille égale (test de Juul et Ugander, PNAS 2021), intervalle à 80 % par bootstrap, graine 749 | Twitter15/16 (Ma, Gao, Wong, ACL 2017) et PHEME (Zubiaga et al., CC BY 4.0), produit par `cascades/cascades.py` |
| `models/desinfo.js`, `data/desinfo.js`, `data/desinfo-rapports.json` | Opérations informationnelles nommées par VIGINUM : acteur, narratifs, but, portée, effet, citations mot pour mot avec page ; rapports SEAE ; études citées | VIGINUM et SGDSN, 15 rapports ; SEAE ; voir `ETUDES` |
| `models/poids.js`, `models/convergence.js`, `data/poids-series.js`, `data/poids-coupes.js` | Parts de la France, de pays comparables et de l'UE à 27 dans la population, le PIB aux PPA, les exportations et les dépenses militaires du monde depuis 1960 ; partage de la baisse entre population et revenu par habitant ; rang ; convergence des revenus (Patel, Sandefur et Subramanian 2021 reconstruit) ; les dix indicateurs de richesse de la loi n° 2015-411. Produit par `scripts/poids/series.py` | ONU WPP 2024, Maddison 2023, FMI WEO, Banque mondiale WDI, SIPRI, Penn World Table 10.0, Insee |
| `models/saillance.js`, `data/saillance.js` | Attention des journaux télévisés au crime face au crime enregistré, 2000 à 2020 : indices base 2000, écart le plus large, élasticité sur les variations annuelles, intervalle à 80 % par bootstrap par blocs, graine 749 | INA (classement thématique des sujets des JT, Licence Ouverte) et SSMSI (état 4001 et base régionale 2016 à 2025, Licence Ouverte), produit par `saillance/saillance.py` |
| `models/visibilite.js`, `data/visibilite.js`, `data/visibilite-cas.json` | Rapports VIGINUM qui décrivent un contenu réel amplifié ou instrumentalisé : acteur, ce qui était réel, limites de portée, citations mot pour mot avec page ; études citées | VIGINUM, mêmes 15 rapports ; voir `ETUDES` |
| `models/programme2027.js`, `data/lignes2027.js` | Programme 2027 d'un parti d'aujourd'hui : les lignes de chaque modèle pour ce parti (`lignesPartis()`, fiscalité), rangées en dépenses et financements comme en 2024, solde en somme des bornes, mesures sans chiffre avec leur modèle ou leur raison | Les modèles cités ; relevé des textes de rang 1 du 29 novembre 2026 |
| `models/budget.js` | La dépense publique ramenée à 1 000 € par mois, par fonction et par thème politique | Insee Première n° 2093, Insee tableau 3.301 |
| `models/residuels.js`, `data/residuels.js` | Mesures du reste « Autres mesures » du NFP : APL, 200 000 logements publics, PTZ, RLS, budget contre les violences, TVA des transports, musées ; les autres au chiffre Montaigne | Sénat, PLF 2026 et 2027, SDES, SGFGAS, DPT ; voir `SOURCES_RESIDUELS` |
| `models/derive.js`, `data/derive.js` | Position de l'électeur médian (Kim-Fording) à chaque législative, en France et dans 14 démocraties d'Europe de l'Ouest depuis 1945 ; pente par décennie, variance de Newey-West lue en fixed-b (Bunzel-Vogelsang) ; test de boucle de Meadows | ParlGov Release 2024 (CC0), ministère de l'Intérieur 2024 ; voir `SOURCES_DERIVE` dans `data/derive-sources.js` |
| `data/derive-resultats.js` | Résultats du modèle de dérive pour le site, sans relancer les 10 000 tirages ; `test/derive.test.js` vérifie qu'il est à jour | `derive/resultats.mjs` |
| `data/derive-cow.js` | Opinions mesurées par enquête, 27 pays, 1981 à 2016 : moyennes et centiles 10 et 90 par domaine et biennium, France et Europe | Caughey, O'Grady, Warshaw (2019), réplication CC0, par `derive/cow.py` |

## Prêts à taux zéro de la SGFGAS

Les nombres de PTZ par année, type et zone de `data/residuels.js` viennent du fichier public de la SGFGAS :

```sh
curl -o opendataptz2022.csv https://static.data.gouv.fr/resources/base-de-donnees-ptz-prets-a-taux-zero/20220412-162011/opendataptz2022.csv
python3 sgfgas/ptz.py opendataptz2022.csv   # doit redonner les nombres de data/residuels.js
```

## Régénérer `data/dette-series.js`

Les séries trimestrielles du VAR de la dette (Insee, BCE, OCDE) sont téléchargées par un script. Le relancer change les chiffres publiés et les tests qui les épinglent.

```sh
node scripts/series-dette.js
```

## Régénérer les données de dérive

```sh
python3 derive/extraire.py                                           # data/derive.js (ParlGov, Intérieur)
uv run --with pandas --with pyreadstat python derive/cow.py          # data/derive-cow.js (1,5 Go téléchargés)
node derive/resultats.mjs                                            # data/derive-resultats.js
sh derive/r1.sh                                                      # contrôle R1 contre manifestoR (docker)
```

Les fichiers bruts vont dans `derive/brut/`, non versionné.

## Régénérer `data/cascades.js` et vérifier `data/desinfo-rapports.json`

`cascades/cascades.py` télécharge Twitter15/16 et PHEME, vérifie leur sha256 et écrit une ligne par cascade, sans identifiant ni texte. Python 3, bibliothèque standard.

```sh
python3 cascades/cascades.py
uv run --no-project --with pytest python -m pytest -q cascades   # le fichier livré est celui que produit le script
```

`desinfo/verifier.py` vérifie que chaque citation de `data/desinfo-rapports.json` et de `data/visibilite-cas.json` figure à sa page dans le PDF du rapport (URL dans chaque entrée, enregistré sous `<cle>.pdf`). Il demande `pdftotext` (poppler).

```sh
python3 desinfo/verifier.py <dossier des PDF>
```

## Régénérer `data/saillance.js`

`saillance/saillance.py` télécharge le classement thématique des JT de l'INA et deux fichiers du SSMSI, vérifie leur sha256 et écrit des totaux annuels. Python 3, bibliothèque standard. `desinfo/verifier.py` vérifie aussi les citations de `data/visibilite-cas.json`.

```sh
python3 saillance/saillance.py
uv run --no-project --with pytest python -m pytest -q saillance   # le fichier livré est celui que produit le script
```

## Régénérer `data/fiscalite.js` et `data/smic.js`

Le chiffrage fiscal et le gain du Smic tournent sur OpenFisca-France, épinglé dans `openfisca/requirements.txt`. Le site ne lit que le JSON écrit ; Python sert seulement à le régénérer.

```sh
uv venv -p 3.12 .venv
uv pip install -p .venv/bin/python -r openfisca/requirements.txt
.venv/bin/python openfisca/chiffrer.py
.venv/bin/python openfisca/smic.py
.venv/bin/python -m pytest -q openfisca   # le JSON livré est celui que produit la version épinglée
```

Les chiffrages par mesure sont en cours de remplacement par des modèles fondés sur les données et modèles publics (Insee, DG Trésor, COR, DREES, OpenFisca).

Licence MIT.

## Recherche dans les textes des groupes RN, DR, UDR et GDR

`scripts/textes-groupes/` cherche un paramètre dans les amendements et les propositions de loi d'un groupe de la 17e législature, pour les lignes des partis sans programme complet et pour le rang 2 du RN (docs/PHILOSOPHY.md, ordre des sources). Python 3, aucune dépendance. Les données ne sont pas dans le dépôt (environ 270 Mo) ; le dossier de travail du 29 novembre 2026 est conservé hors dépôt.

```sh
python3 -I scripts/textes-groupes/extract.py Amendements.json.zip out/amdts4.jsonl   # archive « Tous les amendements » de l'Assemblée
python3 -I scripts/textes-groupes/bills.py . out/ppl4.json                            # Dossiers_Legislatifs.json.zip, groupe du premier auteur
python3 -I scripts/textes-groupes/prep_ppl.py .                                       # texte des propositions de loi, raw/ppl/<uid>.html
TEXTES_DIR=. python3 -I scripts/textes-groupes/scan.py RN age,duree 15 2024-07-01    # touches par sujet, amendements « de repli » ou « d'appel » exclus
ROWS=rows.py python3 -I scripts/textes-groupes/verify.py bin txt                      # chaque extrait « » contre le texte de sa source, page citée
```

- Groupes : RN `PO845401`, DR `PO845425`, UDR `PO872880`, GDR `PO845514`. Pour le PCF, `scan.py` ne garde que les premiers signataires déclarés « Parti communiste français » sur la liste de rattachement 2027 de l'Assemblée (`ALLGDR=1` garde tout le groupe).
- Une touche est un texte qui contient l'expression du sujet (liste `T` de `scan.py`), après normalisation (minuscules, sans accents). Une absence de touche ne prouve pas l'absence de texte.
- `bills.py` lit `out/groupmap.json` (groupe de chaque député par date) et `rattach_check.py` lit `out/rattach.json` (liste de rattachement 2027). Ces deux fichiers sont dans le dossier de travail ; le script qui les a produits n'a pas été conservé.
