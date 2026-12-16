import { API_URL } from "./config";
import type { CreateCardsetPayload } from "./createCardset";

export const updateCardset = async (id: string | number, payload: CreateCardsetPayload) => {
  const response = await fetch(`${API_URL}/cardsets/${id}`, {
    method: "PATCH", // или "PUT", в зависимости от контроллера в NestJS
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      description: payload.description?.trim() || undefined,
      color: payload.color,
      icon: payload.icon,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Ошибка обновления набора: ${response.status}`);
  }

  return response.json();
};
