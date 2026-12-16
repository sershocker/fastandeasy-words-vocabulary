import { API_URL } from "./config";
import type { Word } from "@/types/Word";

export interface CreateWordPayload {
  original: string;
  definition?: string;
  translation: string;
  cardsetIds?: number[];
}

export const createWord = async (payload: CreateWordPayload): Promise<Word> => {
  const response = await fetch(`${API_URL}/words`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      original: payload.original.trim(),
      definition: payload.definition?.trim() || undefined,
      translation: payload.translation.trim(),
      ...(payload.cardsetIds?.length ? { cardsetIds: payload.cardsetIds } : {}),
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Ошибка создания слова: ${response.status}`);
  }

  return response.json();
};
