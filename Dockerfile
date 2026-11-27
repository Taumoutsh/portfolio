# Tomarea : page statique servie par nginx, sans étape de construction.
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /usr/share/nginx/html/
# lancé par l'image nginx au démarrage : écrit contact.json depuis CONTACT_EMAIL
COPY --chmod=755 docker/40-contact.sh /docker-entrypoint.d/40-contact.sh
EXPOSE 6101
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1:6101/ > /dev/null || exit 1
