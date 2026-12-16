import { API_URL } from "./config";

export const deleteWord = async (id: number | string): Promise<void> => {
  const response = await fetch(`${API_URL}/words/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(errorData?.message || `Ошибка удаления слова: ${response.status}`);
  }
};
