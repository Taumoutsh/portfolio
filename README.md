# Tomarea

Page d'accueil de **tomarea.fr** : elle présente les trois sites hébergés sur ses sous-domaines.

| Site | Adresse | En bref |
| --- | --- | --- |
| Cyclisme Tomarea | https://cyclisme.tomarea.fr | Résultats du cyclisme amateur (FFC), profils de coureurs, courses à venir |
| GameSpotter | https://gamespotter.tomarea.fr | Devine le jeu vidéo à partir d'une vue, puis place-toi sur sa carte |
| Listom | https://listom.tomarea.fr | Listes de cadeaux partagées, sans doublon |

Chaque carte reprend l'allure de son site : dégradé marine et italique Rebelton pour Cyclisme (avec la carte des régions), encre marine, souci et turquoise en Chakra Petch pour GameSpotter, lavande et framboise en Bricolage Grotesque pour Listom (avec la guirlande et le lutin). Thème clair ou sombre (celui du système, ou le bouton en haut à droite).

Page statique, sans dépendance ni étape de construction : tout est dans `site/`.

## Voir en local

```bash
cd site && python3 -m http.server 8000
```

## Déployer avec Docker (derrière Nginx Proxy Manager)

```bash
git clone https://github.com/taumoutsh/portfolio.git && cd portfolio
docker network ls                 # repérez le réseau de NPM (souvent npm_default)
echo "NPM_NETWORK=npm_default" > .env
docker compose up -d --build
curl -I http://127.0.0.1:6101/    # vérification
```

Dans NPM, le **Proxy Host** `tomarea.fr` (et `www.tomarea.fr`) pointe aujourd'hui vers Cyclisme : changez-le en

| Champ | Valeur |
| --- | --- |
| Forward Hostname / IP | `tomarea` |
| Forward Port | `6101` |
| Scheme | `http` |

## Modifier

- Après une modification de `styles.css`, `app.js` ou `theme.js` : augmenter le numéro `?v=` de son lien dans `site/index.html` (ces fichiers sont gardés 7 jours en cache par Cloudflare et les navigateurs).

- Textes et liens : `site/index.html`.
- Couleurs de chaque carte : `site/styles.css`, sections `.cyc`, `.gs`, `.lis`.
- La carte de France est une version allégée de celle de Cyclisme (simplemaps.com, usage commercial libre).
- La police Rebelton (`site/fonts/rebelton.ttf`) vient du dépôt de Cyclisme.
