import { useState, useEffect, useCallback } from "react";
import { API_URL } from "../config";
import type { Word } from "@/types/Word"; // Проверь точный путь и регистр файла!

export const useWords = (cardsetId: string | number | null) => {
  const [words, setWords] = useState<Word[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWords = useCallback(
    async (signal?: AbortSignal) => {
      setIsLoading(true);
      setError(null);

      try {
        // Если выбран конкретный набор — запрашиваем слова этого набора, иначе все слова
        const query = cardsetId !== null && cardsetId !== "all-words" ? `?cardsetId=${cardsetId}` : "";

        const response = await fetch(`${API_URL}/words${query}`, { signal });

        if (!response.ok) {
          throw new Error(`Ошибка загрузки слов: ${response.status}`);
        }

        const data: Word[] = await response.json();
        setWords(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Не удалось загрузить слова");
      } finally {
        setIsLoading(false);
      }
    },
    [cardsetId],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchWords(controller.signal);
    return () => controller.abort();
  }, [fetchWords]);

  // Оптимистичное / мгновенное добавление нового слова в UI без повторного GET-запроса
  const appendWord = useCallback((newWord: Word) => {
    setWords((prev) => [...prev, newWord]);
  }, []);

  const replaceWord = useCallback((updatedWord: Word) => {
    setWords((prev) => prev.map((w) => (w.id === updatedWord.id ? updatedWord : w)));
  }, []);

  const removeWord = useCallback((id: number) => {
    setWords((prev) => prev.filter((w) => w.id !== id));
  }, []);

  return {
    words,
    isLoading,
    error,
    refetch: () => fetchWords(),
    appendWord,
    replaceWord,
    removeWord,
  };
};
