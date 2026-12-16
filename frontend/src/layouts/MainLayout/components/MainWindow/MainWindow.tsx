import React from "react";
import styles from "./MainWindow.module.scss";
import WordsList from "@/components/WordsList/WordsList";
import AddWordPanel from "@/components/AddWordPanel/AddWordPanel";
import type { Word } from "@/types/Word";

interface MainWindowProps {
  selectedSetId: string | number | null;
  words: Word[];
  isLoading: boolean;
  error: string | null;
  onWordAdded: (word: Word) => void;
  onWordDelete: (id: number) => void;
  onEditOpen?: (word: Word) => void;
}

export default function MainWindow({
  selectedSetId,
  words,
  isLoading,
  error,
  onWordAdded,
  onWordDelete,
  onEditOpen,
}: MainWindowProps) {
  return (
    <div className={styles.MainWindow}>
      <WordsList
        words={words}
        isLoading={isLoading}
        error={error}
        onWordDelete={onWordDelete}
        onEditOpen={onEditOpen}
      />
      <AddWordPanel className={styles.AddWordPanel} cardsetId={selectedSetId} onWordAdded={onWordAdded} />
    </div>
  );
}
