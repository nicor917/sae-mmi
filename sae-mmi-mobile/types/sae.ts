export type SaeAnnee = 'MMI2' | 'MMI3';

export type SaeDomaine =
  | 'Développement'
  | 'Création'
  | 'DI'
  | '3D'
  | 'Web'
  | string;

export interface Sae {
  id: string;
  titre: string;
  annee: SaeAnnee;
  semestre: string;
  domaine: SaeDomaine;
  competences: string;
  ue: string;
  auteurs: string[];
  dateDebut: string;
  dateFin: string;
  noteObtenue: number;
  tauxReussite: number;
  imagesIllustration: string[];
  lienSite: string;
  lienProductions: string;
}

export type SaeCreateInput = Omit<Sae, 'id'>;
