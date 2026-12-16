import { API_URL } from "./config";

export interface CreateCardsetPayload {
  name: string;
  description?: string;
  color: string;
  icon: string;
}

export const createCardset = async (payload: CreateCardsetPayload) => {
  const response = await fetch(`${API_URL}/cardsets`, {
    method: "POST",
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
    throw new Error(errorData?.message || `Ошибка создания набора: ${response.status}`);
  }

  return response.json();
};
