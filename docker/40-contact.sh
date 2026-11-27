#!/bin/sh
# Adresse de contact : lue dans CONTACT_EMAIL (fichier .env) au démarrage du conteneur.
# Elle n'est jamais écrite dans la page : contact.json la donne à l'envers et encodée en base64,
# et app.js la remet en clair seulement au clic sur « Contact ». Sans adresse, pas de fichier :
# le bouton reste caché.
set -eu
out=/usr/share/nginx/html/contact.json
if [ -n "${CONTACT_EMAIL:-}" ]; then
  enc=$(printf '%s' "$CONTACT_EMAIL" | rev | base64 | tr -d '\n')
  printf '{"m":"%s"}\n' "$enc" > "$out"
  echo "contact : adresse configurée"
else
  rm -f "$out"
  echo "contact : pas d'adresse (CONTACT_EMAIL vide), bouton masqué"
fi
