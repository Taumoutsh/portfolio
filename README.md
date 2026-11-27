# Tomarea

Page d'accueil de **tomarea.fr** : elle présente les sites publics hébergés sur ses sous-domaines.

| Site | Adresse | En bref |
| --- | --- | --- |
| Cyclisme Tomarea | https://cyclisme.tomarea.fr | Résultats du cyclisme amateur (FFC), profils de coureurs, courses à venir |
| GameSpotter | https://gamespotter.tomarea.fr | Devine le jeu vidéo à partir d'une vue, puis place-toi sur sa carte |

Chaque carte reprend l'allure de son site : dégradé marine et italique Rebelton pour Cyclisme (avec la carte des régions), encre marine, souci et turquoise en Chakra Petch pour GameSpotter. Listom (listom.tomarea.fr) reste personnel et n'y figure pas. Thème clair ou sombre (celui du système, ou le bouton en haut à droite).

Page statique, sans dépendance ni étape de construction : tout est dans `site/`.

## Voir en local

```bash
cd site && python3 -m http.server 8000
```

## Déployer avec Docker (derrière Nginx Proxy Manager)

```bash
git clone https://github.com/taumoutsh/portfolio.git && cd portfolio
docker network ls                 # repérez le réseau de NPM (souvent npm_default)
cat > .env <<'FIN'
NPM_NETWORK=npm_default
CONTACT_EMAIL=vous@exemple.fr
FIN
docker compose up -d --build
curl -I http://127.0.0.1:6101/    # vérification
```

Dans NPM, le **Proxy Host** `tomarea.fr` (et `www.tomarea.fr`) pointe aujourd'hui vers Cyclisme : changez-le en

| Champ | Valeur |
| --- | --- |
| Forward Hostname / IP | `tomarea` |
| Forward Port | `6101` |
| Scheme | `http` |

## Bouton « Contact »

`CONTACT_EMAIL` (fichier `.env`) donne l'adresse du bouton « Contact » du pied de page. Elle n'est jamais écrite dans la page : au démarrage, `docker/40-contact.sh` l'écrit à l'envers et en base64 dans `contact.json`, et `site/app.js` ne la remet en clair qu'au clic, pour ouvrir la messagerie. Sans adresse, le bouton n'apparaît pas. Après un changement de l'adresse : `docker compose up -d` (pas besoin de reconstruire).

## Modifier

- Après une modification de `styles.css`, `app.js` ou `theme.js` : augmenter le numéro `?v=` de son lien dans `site/index.html` (ces fichiers sont gardés 7 jours en cache par Cloudflare et les navigateurs).

- Textes et liens : `site/index.html`.
- Couleurs de chaque carte : `site/styles.css`, sections `.cyc` et `.gs`.
- La carte de France est une version allégée de celle de Cyclisme (simplemaps.com, usage commercial libre).
- La police Rebelton (`site/fonts/rebelton.ttf`) vient du dépôt de Cyclisme.
