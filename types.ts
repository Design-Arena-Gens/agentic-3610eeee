export type LawCategory = 'Act' | 'Ind AS' | 'AS' | 'Rule' | 'Guidance' | 'Regulation';

export interface LawDocument {
  id: string;
  title: string;
  category: LawCategory;
  year?: number;
  authority?: string; // e.g., MCA, CBDT, CBIC, ICAI, SEBI
  summary: string;
  tags?: string[];
  sourceUrl?: string;
  sections?: { code: string; title: string }[];
  body?: string; // brief description
}
