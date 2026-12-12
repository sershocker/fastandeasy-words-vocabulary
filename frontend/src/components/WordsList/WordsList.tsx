import React, { useEffect, useState } from "react";
import styles from "./WordsList.module.scss";
import type { Word } from "../../types/word";
import AddWord from "../WordsItem/WordsItem";
import { API_URL } from "../../api/config";

export default function WordsList() {
  // Указываем Word[] вместо string[]
  const [words, setWords] = useState<Word[]>([]);

  const handleWordAdded = (newWord: Word) => {
    setWords((prev) => [...prev, newWord]);
  };
  const handleWordDelete = (id: number) => {
    setWords((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const fetchWords = async () => {
      const response = await fetch(`${API_URL}/words`);
      if (!response.ok) {
        throw new Error(`${response.status}`);
      }
      const data: Word[] = await response.json();
      setWords(data);
    };
    fetchWords();
  }, []);

  return (
    <div className={styles.wordsList}>
      {words.map((obj) => (
        <AddWord key={obj.id} word={obj} onWordDelete={handleWordDelete} />
      ))}
      <AddWord onWordAdded={handleWordAdded} />
    </div>
  );
}
