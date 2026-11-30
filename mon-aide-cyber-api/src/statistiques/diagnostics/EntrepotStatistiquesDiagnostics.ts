export interface EntrepotStatistiquesDiagnostics {
  nombreDeDiagnosticsInitiesParAidantOuUtilisateurInscrit(): Promise<{
    nombre: number;
    date: Date;
  }>;
}
