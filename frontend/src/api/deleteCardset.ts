import { API_URL } from "./config";

export const deleteCardset = async (id: number | string): Promise<void> => {
  const response = await fetch(`${API_URL}/cardsets/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Ошибка удаления набора: ${response.status}`);
  }
};
