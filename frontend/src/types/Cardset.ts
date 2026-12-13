import type { ReactNode } from "react";

export interface Cardset {
  id: string | number;
  icon: ReactNode; // Позволяет передавать как SVG/компоненты иконок, так и строки/эмодзи
  title: string;
  color: string;
}

export interface CardsetDto {
  id: string | number;
  icon: string;
  title: string;
  color: string;
}
