import type { Cardset } from "./Cardset";

export interface Word {
  id: number;
  original: string;
  definition?: string;
  translation: string;
  rating?: number;
  cardsets?: Cardset[];
}
