import React, { useState } from "react";
import styles from "./WordsItem.module.scss";
import type { Word } from "@/types/Word";
import { deleteWord } from "@/api/deleteWord";
import { Pencil, Trash2 } from "lucide-react";

interface WordsItemProps {
  word: Word;
  onWordDelete?: (id: number) => void;
  onEditOpen?: (word: Word) => void; // Коллбэк на будущее, когда появится панель редактирования
}

// Плавный переход цвета через HSL: 0 (красный) -> 50 (жёлтый) -> 120 (зелёный)
const getRatingBadgeStyle = (rating: number = 0): React.CSSProperties => {
  const clamped = Math.max(0, Math.min(100, rating));
  // 0..50 -> hue 0..48 (красный -> жёлтый), 50..100 -> hue 48..135 (жёлтый -> зелёный)
  const hue = clamped <= 50 ? (clamped / 50) * 48 : 48 + ((clamped - 50) / 50) * 87;

  return {
    backgroundColor: `hsla(${Math.round(hue)}, 85%, 52%, 0.18)`,
    color: `hsl(${Math.round(hue)}, 75%, 30%)`,
    borderColor: `hsla(${Math.round(hue)}, 75%, 45%, 0.35)`,
  };
};

export default function WordsItem({ word, onWordDelete, onEditOpen }: WordsItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!word) return null;

  const rating = word.rating ?? 0;

  const handleOpenEdit = () => {
    if (isDeleting) return;
    if (onEditOpen) {
      onEditOpen(word);
    } else {
      // Временная заглушка панели редактирования
      console.log("Открыть панель редактирования для слова:", word);
      alert(`Редактирование слова: "${word.original}" (панель в разработке)`);
    }
  };

  const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Чтобы клик по корзине не открывал панель редактирования
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await deleteWord(word.id);
      onWordDelete?.(word.id);
    } catch (error) {
      console.error("Не удалось удалить слово:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    handleOpenEdit();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleOpenEdit}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpenEdit();
        }
      }}
      className={`${styles.item} ${isDeleting ? styles.deleting : ""}`}
      aria-label={`Слово ${word.original} — ${word.translation}. Нажмите для редактирования`}
    >
      {/* Текстовые поля (div вместо input) */}
      <div className={styles.contentGroup}>
        <div className={`${styles.cell} ${styles.original}`} title={word.original}>
          {word.original}
        </div>

        <div className={styles.divider} aria-hidden="true" />

        <div
          className={`${styles.cell} ${styles.definition} ${!word.definition ? styles.empty : ""}`}
          title={word.definition || "Без примера"}
        >
          {word.definition || "—"}
        </div>

        <div className={styles.divider} aria-hidden="true" />

        <div className={`${styles.cell} ${styles.translation}`} title={word.translation}>
          {word.translation}
        </div>
      </div>

      {/* Правая часть: бейдж рейтинга + кнопки действий */}
      <div className={styles.actionsGroup}>
        <div
          className={styles.ratingBadge}
          style={getRatingBadgeStyle(rating)}
          title={`Уровень изучения: ${rating} из 100`}
        >
          {rating}/100
        </div>

        <button
          type="button"
          onClick={handleEditButtonClick}
          className={`${styles.actionButton} ${styles.mobileEditButton}`}
          disabled={isDeleting}
          aria-label="Редактировать слово"
          title="Редактировать"
        >
          <Pencil size={16} />
        </button>

        <button
          type="button"
          onClick={handleDelete}
          className={`${styles.actionButton} ${styles.deleteButton}`}
          disabled={isDeleting}
          aria-label="Удалить слово"
          title="Удалить"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}
