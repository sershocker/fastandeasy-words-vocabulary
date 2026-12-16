import React from "react";
import styles from "./WordsList.module.scss";
import type { Word } from "@/types/Word";
import WordsItem from "../WordsItem/WordsItem";

interface WordsListProps {
  words: Word[];
  isLoading?: boolean;
  error?: string | null;
  onWordDelete?: (id: number) => void;
  onEditOpen?: (word: Word) => void;
}

export default function WordsList({
  words,
  isLoading = false,
  error = null,
  onWordDelete,
  onEditOpen,
}: WordsListProps) {
  if (isLoading) {
    return (
      <div className={styles.wordsList}>
        <div className={styles.stateMessage}>Загрузка слов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.wordsList}>
        <div className={`${styles.stateMessage} ${styles.error}`}>{error}</div>
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <div className={styles.wordsList}>
        <div className={styles.stateMessage}>
          В этом наборе пока нет слов. Добавьте первое слово через панель снизу.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wordsList}>
      {words.map((word) => (
        <WordsItem key={word.id} word={word} onWordDelete={onWordDelete} onEditOpen={onEditOpen} />
      ))}
    </div>
  );
}
