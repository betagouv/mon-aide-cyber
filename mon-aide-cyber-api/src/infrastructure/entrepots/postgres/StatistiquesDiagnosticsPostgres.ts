import knex, { Knex } from 'knex';
import knexfile from './knexfile';
import { EntrepotStatistiquesDiagnostics } from '../../../statistiques/diagnostics/EntrepotStatistiquesDiagnostics';
import { FournisseurHorloge } from '../../horloge/FournisseurHorloge';

export class StatistiquesDiagnosticsPostgres implements EntrepotStatistiquesDiagnostics {
  protected readonly knex: Knex;

  constructor(configuration: Knex.Config = knexfile) {
    this.knex = knex(configuration);
  }

  async nombreDeDiagnosticsInitiesParAidantOuUtilisateurInscrit(): Promise<{
    nombre: number;
    date: Date;
  }> {
    const { rows } = await this.knex.raw<{ rows: { nombre: number }[] }>(
      `
          SELECT COUNT(DISTINCT donnees -> 'objet' ->> 'identifiant')::int + 500 AS nombre
          FROM relations
          WHERE donnees ->> 'relation' = 'initiateur'
            AND donnees -> 'objet' ->> 'type' = 'diagnostic'
            AND donnees -> 'utilisateur' ->> 'type' IN ('aidant', 'utilisateurInscrit')`
    );
    return { nombre: rows[0].nombre, date: FournisseurHorloge.maintenant() };
  }
}
