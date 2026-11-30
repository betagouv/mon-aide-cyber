import knex, { Knex } from 'knex';
import knexfile from './knexfile';

const enDateDeParis = (date: Date): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(date);

export class ObservatoireDeLaDonneePostgres {
  private readonly knex: Knex;

  constructor(configuration: Knex.Config = knexfile) {
    this.knex = knex(configuration);
  }

  async pousseNombreDeDiagnostics(nombre: number, date: Date): Promise<void> {
    await this.knex.raw(
      `INSERT INTO mac.diagnostics (nombre_de_diags, date_donnee) VALUES (?, ?)`,
      [nombre, enDateDeParis(date)]
    );
  }
}
