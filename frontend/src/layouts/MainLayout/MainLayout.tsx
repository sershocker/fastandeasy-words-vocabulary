import React, { useState } from "react";
import WordsList from "../../components/WordsList/WordsList";
import LeftSidebar from "./components/LeftSidebar/LeftSidebar";
import RightSidebar from "./components/RightSidebar/RightSidebar";
import TopBar from "./components/TopBar/TopBar";
import { useCardsets } from "../../api/hooks/useCardsets";
import styles from "./MainLayout.module.scss";

function MainLayout() {
  const [selectedSetId, setSelectedSetId] = useState<string | number | null>(null);
  const { cardsets, isLoading, error, refetch } = useCardsets();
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
      />
      <div className={styles.main}>
        <TopBar className={styles.topBar}></TopBar>
        <WordsList />
        <RightSidebar className={styles.rightSidebar}></RightSidebar>
      </div>
    </div>
  );
}

export default MainLayout;
