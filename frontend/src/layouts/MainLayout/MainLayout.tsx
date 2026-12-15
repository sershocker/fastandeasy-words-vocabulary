import React, { useState } from "react";
import WordsList from "../../components/WordsList/WordsList";
import LeftSidebar from "./components/LeftSidebar/LeftSidebar";
import RightSidebar from "./components/RightSidebar/RightSidebar";
import TopBar from "./components/TopBar/TopBar";
import CreateCardsetModal from "./components/CreateCardsetModal/CreateCardsetModal";
import { useCardsets } from "../../api/hooks/useCardsets";
import styles from "./MainLayout.module.scss";

function MainLayout() {
  const [selectedSetId, setSelectedSetId] = useState<string | number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { cardsets, isLoading, error, refetch } = useCardsets();

  const handleOpenCreateModal = () => setIsCreateModalOpen(true);
  const handleCloseCreateModal = () => setIsCreateModalOpen(false);

  const handleCardsetCreated = () => {
    refetch(); // Обновляем список наборов в LeftSidebar после успешного создания
    handleCloseCreateModal();
  };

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

      <div className={styles.main}>
        <TopBar className={styles.topBar} />
        <WordsList />
        <RightSidebar className={styles.rightSidebar} />
      </div>

      {/* Оверлей модального окна поверх всего интерфейса */}
      {isCreateModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseCreateModal}>
          {/* stopPropagation предотвращает закрытие при клике внутри самой формы */}
          <div onClick={(e) => e.stopPropagation()}>
            <CreateCardsetModal onClose={handleCloseCreateModal} onSuccess={handleCardsetCreated} />
          </div>
        </div>
      )}
    </div>
  );
}

export default MainLayout;
