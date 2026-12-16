import { API_URL } from "./config";
import type { Word } from "@/types/Word";

export interface UpdateWordPayload {
  original?: string;
  definition?: string;
  translation?: string;
  cardsetId?: number | null;
  rating: number;
}

export const updateWord = async (id: number | string, payload: UpdateWordPayload): Promise<Word> => {
  const response = await fetch(`${API_URL}/words/${id}`, {
    method: "PATCH", // или "PUT", в зависимости от декоратора в WordsController
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...(payload.original !== undefined ? { original: payload.original.trim() } : {}),
      ...(payload.definition !== undefined ? { definition: payload.definition.trim() } : {}),
      ...(payload.translation !== undefined ? { translation: payload.translation.trim() } : {}),
      ...(payload.cardsetId !== undefined ? { cardsetId: payload.cardsetId } : {}),
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Ошибка обновления слова: ${response.status}`);
  }

  return response.json();
};
