#! /bin/bash -l

# Ce script est lancé par le crontab dédié à Clever Cloud.
# Il permet au process node d'avoir accès aux variables d'env
# https://developers.clever-cloud.com/doc/administrate/cron/#access-environment-variables

source "$(dirname "$0")/gardeCron.sh"

echo "Pousse le nombre de diagnostics dans l'observatoire depuis ${APP_HOME}"

cd "${APP_HOME}" || exit
npm run -w mon-aide-cyber-api tache:observatoire-pousse-nombre-de-diagnostics
