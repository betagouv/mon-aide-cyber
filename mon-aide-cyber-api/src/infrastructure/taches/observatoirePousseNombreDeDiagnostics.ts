import { StatistiquesDiagnosticsPostgres } from '../entrepots/postgres/StatistiquesDiagnosticsPostgres';
import { ObservatoireDeLaDonneePostgres } from '../observatoire-donnees/observatoireDeLaDonneePostgres';

const stats = new StatistiquesDiagnosticsPostgres();
const observatoire = new ObservatoireDeLaDonneePostgres();

stats
  .nombreDeDiagnosticsInitiesParAidantOuUtilisateurInscrit()
  .then(async ({ nombre, date }) => {
    await observatoire.pousseNombreDeDiagnostics(nombre, date);
    console.log(
      `${nombre} diagnostics poussés dans l’observatoire pour le ${date.toISOString()}`
    );
    process.exit(0);
  })
  .catch((erreur) => {
    console.error(
      'Erreur lors de l’envoi du nombre de diagnostics à l’observatoire',
      erreur
    );
    process.exit(1);
  });
