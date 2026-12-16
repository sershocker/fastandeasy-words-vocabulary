import { useState, useRef, type SyntheticEvent } from "react";
import styles from "./AddWordPanel.module.scss";
import type { Word } from "@/types/Word";
import { API_URL } from "@/api/config";
import { createWord } from "@/api/createWord";
import { Plus, Loader2 } from "lucide-react";

interface AddWordPanelProps {
  cardsetId?: string | number | null;
  onWordAdded?: (newWord: Word) => void;
  className?: string;
}

export default function AddWordPanel({ cardsetId = null, onWordAdded, className }: AddWordPanelProps) {
  const [original, setOriginal] = useState("");
  const [definition, setDefinition] = useState("");
  const [translation, setTranslation] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const originalInputRef = useRef<HTMLInputElement>(null);

  const canSubmit = Boolean(original.trim() && translation.trim()) && !isLoading;

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsLoading(true);

    try {
      const numericSetId =
        typeof cardsetId === "number"
          ? cardsetId
          : cardsetId && cardsetId !== "all-words"
            ? Number(cardsetId)
            : undefined;

      const createdWord = await createWord({
        original,
        definition,
        translation,
        cardsetIds: numericSetId && !Number.isNaN(numericSetId) ? [numericSetId] : undefined,
      });

      onWordAdded?.(createdWord);

      setOriginal("");
      setDefinition("");
      setTranslation("");

      requestAnimationFrame(() => {
        originalInputRef.current?.focus();
      });
    } catch (error) {
      console.error("Не удалось добавить слово:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${styles.panelWrapper} ${className || ""}`}>
      <form onSubmit={handleSubmit} className={styles.composer} aria-label="Добавить новое слово">
        <div className={styles.fieldsGroup}>
          <div className={styles.field}>
            <input
              ref={originalInputRef}
              type="text"
              placeholder="Слово"
              className={`${styles.input} ${styles.inputOriginal}`}
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div className={`${styles.field} ${styles.fieldDefinition}`}>
            <input
              type="text"
              placeholder="Пример использования"
              className={styles.input}
              value={definition}
              onChange={(e) => setDefinition(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div className={styles.field}>
            <input
              type="text"
              placeholder="Перевод"
              className={styles.input}
              value={translation}
              onChange={(e) => setTranslation(e.target.value)}
              disabled={isLoading}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className={styles.sendButton}
          disabled={!canSubmit}
          aria-label="Добавить слово"
          title="Добавить слово (Enter)"
        >
          {isLoading ? <Loader2 size={20} className={styles.spinner} /> : <Plus size={22} strokeWidth={2.5} />}
        </button>
      </form>
    </div>
  );
}
