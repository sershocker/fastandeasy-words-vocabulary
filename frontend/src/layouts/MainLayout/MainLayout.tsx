import React, { useState } from "react";
import MainWindow from "./components/MainWindow/MainWindow";
import LeftSidebar from "./components/LeftSidebar/LeftSidebar";
import RightSidebar from "./components/RightSidebar/RightSidebar";
import TopBar from "./components/TopBar/TopBar";
import CreateCardsetModal from "./components/CreateCardsetModal/CreateCardsetModal";
import { useCardsets } from "../../api/hooks/useCardsets";
import { useWords } from "../../api/hooks/useWords";
import styles from "./MainLayout.module.scss";
import type { Cardset } from "@/types/Cardset";
import type { Word } from "@/types/Word";

function MainLayout() {
  const [selectedSetId, setSelectedSetId] = useState<string | number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCardset, setEditingCardset] = useState<Cardset | null>(null);

  const { cardsets, isLoading, error, refetch } = useCardsets();
  const { words, isLoading: isWordsLoading, error: wordsError, appendWord, removeWord } = useWords(selectedSetId);

  const handleOpenCreateModal = () => {
    setEditingCardset(null);
    setIsCreateModalOpen(true);
  };

  const handleOpenEditModal = () => {
    const activeCardset = cardsets.find((set) => set.id === selectedSetId);
    if (!activeCardset) return;
    setEditingCardset(activeCardset);
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
    setEditingCardset(null);
  };

  const handleCardsetCreated = () => {
    refetch();
    handleCloseCreateModal();
  };

  const handleCardsetDeleted = (deletedId: number | string) => {
    if (selectedSetId === deletedId) {
      setSelectedSetId(null);
    }
    refetch();
    handleCloseCreateModal();
  };

  const handleWordAdded = (newWord: Word) => {
    appendWord(newWord);
    refetch(); // Обновляем рейтинг наборов в сайдбаре
  };

  const handleWordDeleted = (id: number) => {
    removeWord(id);
    refetch(); // Обновляем рейтинг наборов после удаления слова
  };

  const AllWordsCardset: Cardset = {
    id: "all-words",
    icon: "🗂️",
    name: "Все слова",
    color: "#FFFFFFFF",
    description: "",
  };

  const isAllWords = selectedSetId === null || selectedSetId === "all-words";

  return (
    <div>
      <LeftSidebar
        className={styles.leftSidebar}
        items={cardsets}
        activeId={selectedSetId}
        isLoading={isLoading}
        error={error}
        onSelect={setSelectedSetId}
        onRetry={refetch}
        onCreateClick={handleOpenCreateModal}
      />
      <TopBar
        className={styles.topBar}
        item={isAllWords ? AllWordsCardset : cardsets.find((set) => set.id === selectedSetId) || null}
        onEditClick={handleOpenEditModal}
      />
      <div className={styles.main}>
        <MainWindow
          selectedSetId={selectedSetId}
          words={words}
          isLoading={isWordsLoading}
          error={wordsError}
          onWordAdded={handleWordAdded}
          onWordDelete={handleWordDeleted}
        />
        <RightSidebar className={styles.rightSidebar} />
      </div>

      {/* Оверлей модального окна поверх всего интерфейса */}
      {isCreateModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseCreateModal}>
          {/* stopPropagation предотвращает закрытие при клике внутри самой формы */}
          <div onClick={(e) => e.stopPropagation()}>
            <CreateCardsetModal
              initialData={editingCardset}
              onClose={handleCloseCreateModal}
              onSuccess={handleCardsetCreated}
              onDelete={handleCardsetDeleted}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
