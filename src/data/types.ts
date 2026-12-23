export type SectionId = 'inicio' | 'sobre-mi' | 'proyectos' | 'skills' | 'contacto';

export interface SectionDef {
  id: SectionId;
  label: string;
}

export interface Project {
  title: string;
  desc: string;
  /** Cifra dura del proyecto, si la hay. Se pinta como etiqueta roja. */
  metric?: string;
  stack: string[];
  /** null = todavia sin repo publico. La tarjeta se pinta sin enlace. */
  repo: string | null;
  /** Demo en linea. Si existe, la tarjeta lleva ahi y no al repo. */
  demo?: string;
  /** Presentación en línea. Se usa cuando no hay demo. */
  slides?: string;
}

export interface Skill {
  name: string;
  /** 0-100. Se muestra siempre como texto, nunca solo como largo de barra. */
  level: number;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
}
