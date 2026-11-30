export default {
  client: 'pg',
  connection: process.env.OBSERVATOIRE_URL_SERVEUR_BASE_DONNEES!,
  pool: { min: 0, max: 1 },
};
