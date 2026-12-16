import type { CardsetDto, Cardset } from "../types/Cardset";
import { API_URL } from "./config";

export const fetchCardsets = async (signal?: AbortSignal): Promise<Cardset[]> => {
  const response = await fetch(`${API_URL}/cardsets`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Ошибка загрузки наборов: ${response.status} ${response.statusText}`);
  }

  const data: CardsetDto[] = await response.json();

  // Нормализуем данные под интерфейс компонента
  return data.map((item) => ({
    id: item.id,
    icon: item.icon, // Если используешь иконочный шрифт/библиотеку, здесь можно маппить строку в компонент
    name: item.name ?? "Без названия",
    color: item.color || "#9ca3af",
    description: item.description || "",
  }));
};

export default fetchCardsets;
