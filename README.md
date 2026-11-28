# 749 · modèles

Les modèles et les données derrière chaque chiffre publié par 749. Node 20, aucune dépendance.

```sh
node --test
```

| Fichier | Rôle | Sources |
|---|---|---|
| `data/programmes.js` | Programmes chiffrés, constantes France | Voir `SOURCES` dans le fichier |
| `data/multiplicateurs.js` | Fourchettes de multiplicateurs par type de mesure | CBO, février 2015, tableau 3 |
| `models/statique.js` | Solde sans effet sur l'activité, ramené par habitant | Insee |
| `models/uniforme.js` | Multiplicateur unique | |
| `models/montecarlo.js` | Multiplicateurs par catégorie, 10 000 tirages, graine 749 | CBO |
| `models/tva.js` | Gain d'un foyer à une baisse de TVA sur l'énergie | |
| `models/budget.js` | La dépense publique ramenée à 1 000 € par mois | Insee Première n° 2093 |

Les chiffrages par mesure sont en cours de remplacement par des modèles fondés sur les données et modèles publics (Insee, DG Trésor, COR, DREES, OpenFisca).

Licence MIT.
