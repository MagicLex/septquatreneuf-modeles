# 749 · modèles

Les modèles et les données derrière chaque chiffre publié par 749. Node 20, aucune dépendance.

```sh
node --test
```

| Fichier | Rôle | Sources |
|---|---|---|
| `data/programmes.js` | Programmes chiffrés, constantes France | Voir `SOURCES` dans le fichier |
| `data/multiplicateurs.js` | Réponse du solde public et du PIB par instrument, à 1, 2, 3, 5 et 10 ans | Insee et DG Trésor, Mésange 2017 (G2017/04) ; bande Insee 2024-07 |
| `models/statique.js` | Solde sans effet sur l'activité, ramené par habitant | Insee |
| `models/uniforme.js` | Multiplicateur unique | |
| `models/montecarlo.js` | Effet de chaque mesure sur le solde public par instrument Mésange, 10 000 tirages, graine 749 | Mésange 2017 |
| `models/tva.js` | Gain d'un foyer à une baisse de TVA sur l'énergie | |
| `models/budget.js` | La dépense publique ramenée à 1 000 € par mois | Insee Première n° 2093 |

Les chiffrages par mesure sont en cours de remplacement par des modèles fondés sur les données et modèles publics (Insee, DG Trésor, COR, DREES, OpenFisca).

Licence MIT.
