import 'react';

// Fichier créé manuellement, car depuis l'UI Kit v1.26, il n'est plus généré automatiquement.
// En théorie, l'UI kit devrait le fournir, mais comme solution de contournement, on le crée manuellement.

// Types repris de l'UI Kit (src/lib/types, v1.28.4).
// Depuis React 19, les props des custom elements sont affectées en tant que propriétés JS :
// les props de type Object / Array doivent donc recevoir des objets, et non du JSON sérialisé.
type CibleLien = '_self' | '_blank' | '_parent' | '_top';
type ImageLabAnssi = { lien: string; alt: string };
type ActionLabAnssi = { titre: string; lien: string; target?: CibleLien };
type VideoLabAnssi = {
  source: string;
  sourcesoustitres?: string;
  imagedecouverture?: string;
};
type TuileLabAnssi = {
  titre: string;
  illustration?: ImageLabAnssi;
  contenu?: string;
};
type EtapeMarelleLabAnssi = {
  titre: string;
  description: string;
  lien?: { href: string; texte: string; target?: CibleLien };
  illustration: ImageLabAnssi;
};
type TemoignageLabAnssi = { auteur: string; citation: string; source: string };

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'lab-anssi-alerte': { description: string };
      'lab-anssi-centre-aide': { nomService: string; liens: string };
      'lab-anssi-bouton-suite-cyber-navigation': { sourceUtm?: string };
      'lab-anssi-navigation-pied-de-page': { conforme?: string };
      'lab-anssi-mes-services-cyber-lien-diagnostic-cyber': {
        lien: string;
        versExterne?: string;
      };
      'lab-anssi-mes-services-cyber-bandeau': {};
      'lab-anssi-resume-pssi': { nomService: string };
      'lab-anssi-brique-contenu-a-deux-colonnes': {
        titre: string;
        paragraphe: string;
        action?: string;
        ordre?: string;
        illustration: string;
      };
      'lab-anssi-brique-hero': {
        titre: string;
        soustitre: string;
        illustration: ImageLabAnssi;
        badge?: boolean;
        actiongauche: ActionLabAnssi;
        actiondroite: ActionLabAnssi;
        partenaires?: ImageLabAnssi[];
      };
      'lab-anssi-titre-multimedia': {
        titre: string;
        multimedia: VideoLabAnssi;
      };
      'lab-anssi-presentation-anssi': {};
      'lab-anssi-brique-rejoindre-la-communaute': {
        titre: string;
        raisons: string[];
        action?: ActionLabAnssi;
        illustration: ImageLabAnssi;
      };
      'lab-anssi-temoignages': {
        titre?: string;
        temoignages?: TemoignageLabAnssi[];
      };
      'lab-anssi-marelle': {
        titre?: string;
        etapesmarelle?: EtapeMarelleLabAnssi[];
        action: ActionLabAnssi;
      };
      'lab-anssi-carrousel-tuiles': { tuiles?: TuileLabAnssi[] };
      'lab-anssi-bandeau-titre': {
        titre: string;
        description?: string;
        'fil-ariane'?: string;
        tag?: string;
      };
      'lab-anssi-liste-articles': {
        articles: string;
        categories: string;
        'id-categorie-choisie'?: string;
      };
      'lab-anssi-page-crisp': { contenu: string; 'table-des-matieres': string };
    }
  }
}
