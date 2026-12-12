import { useState, type SyntheticEvent } from "react";
import styles from "./WordsItem.module.scss";
import type { Word } from "../../types/word";
import { API_URL } from "../../api/config";
import { Check, Plus, TrashIcon } from "lucide-react";

interface AddWordProps {
  // Колбэк, чтобы сразу добавить созданное слово в список на экране
  onWordAdded?: (newWord: Word) => void;
  onWordDelete?: (id: number) => void;
  word?: Word;
}

export default function AddWord({ onWordAdded, onWordDelete, word }: AddWordProps) {
  const [original, setOriginal] = useState(word?.original || "");
  const [definition, setDefinition] = useState(word?.definition || "");
  const [translation, setTranslation] = useState(word?.translation || "");
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setEditing] = useState(false);

  const addItem = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!original.trim() || !translation.trim()) {
      return;
    }

    setIsLoading(true);

    try {
      const id = word?.id ? `/${word.id}` : ``;
      const response = await fetch(`${API_URL}/words${id}`, {
        method: !word ? "POST" : "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          original: original.trim(),
          definition: definition.trim(),
          translation: translation.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }
      const createdWord: Word = await response.json();

      // Передаем новое слово в родительский компонент (WordsList)

      onWordAdded?.(createdWord);

      setOriginal("");
      setDefinition("");
      setTranslation("");
    } catch (error) {
      console.error("Не удалось добавить слово:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateItem = async () => {
    //if (is)
    if (!original.trim() || !translation.trim()) {
      return;
    }
  };

  const deleteItem = async () => {
    try {
      if (!word?.id) return;
      const id = `/${word?.id}`;
      const response = await fetch(`${API_URL}/words${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      // Передаем новое слово в родительский компонент (WordsList)
      onWordDelete?.(word?.id);
      // Очищаем поля формы после успешного сохранения
    } catch (error) {
      console.error("Не удалось удалить слово:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={addItem}
      className={`${styles.item} ${isEditing ? styles.item__active : " "}`}
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
    >
      <div>
        <input
          type="text"
          placeholder="original"
          className={styles.input}
          value={original}
          onChange={(e) => setOriginal(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      <div>
        <input
          type="text"
          placeholder="description"
          className={styles.input}
          value={definition}
          onChange={(e) => setDefinition(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <div>
        <input
          type="text"
          placeholder="translation"
          className={styles.input}
          value={translation}
          onChange={(e) => setTranslation(e.target.value)}
          disabled={isLoading}
          required
        />
      </div>
      {!word ? (
        <div>
          <button type="submit" className={styles.addButton} disabled={isLoading}>
            <Plus size={18} />
          </button>
          <button type="submit" className={styles.addButton} disabled={isLoading}>
            <Plus size={18} />
          </button>
        </div>
      ) : (
        <div>
          <button type="button" onClick={() => updateItem()} className={styles.addButton} disabled={isLoading}>
            <Check size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              deleteItem();
            }}
            className={styles.addButton}
            disabled={isLoading}
          >
            <TrashIcon size={18} />
          </button>
        </div>
      )}
    </form>
  );
}
