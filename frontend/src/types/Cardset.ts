import type { ReactNode } from "react";

export interface Cardset {
  id: string | number;
  icon: ReactNode; // Позволяет передавать как SVG/компоненты иконок, так и строки/эмодзи
  name: string;
  color: string;
  description?: string | null;
}

export interface CardsetDto {
  id: string | number;
  icon: string;
  name: string;
  color: string;
  description?: string | null;
}
