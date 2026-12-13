import { fetchCardsets } from "./../cardsetApi";
import { useState, useEffect, useCallback } from "react";
import type { Cardset } from "./../../types/Cardset";

interface UseCardsetsResult {
  cardsets: Cardset[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useCardsets = (): UseCardsetsResult => {
  const [cardsets, setCardsets] = useState<Cardset[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);

  const refetch = useCallback(() => {
    setReloadTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const items = await fetchCardsets(controller.signal);
        setCardsets(items);
      } catch (err) {
        // Игнорируем ошибку, если запрос был отменен намеренно при размонтировании
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setError(err instanceof Error ? err.message : "Неизвестная ошибка сети");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadData();

    return () => {
      controller.abort();
    };
  }, [reloadTrigger]);

  return { cardsets, isLoading, error, refetch };
};
