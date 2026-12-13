import React, { useState } from "react";
import styles from "./LeftSidebar.module.scss";
import type { Cardset } from "../../../../types/Cardset";

interface LeftSidebarProps {
  className?: string;
  items: Cardset[];
  activeId?: string | number | null;
  isLoading?: boolean;
  error?: string | null;
  onSelect: (id: string | number | null) => void;
  onRetry?: () => void;
}

function LeftSidebar({
  className,
  items,
  activeId = null,
  isLoading = false,
  error = null,
  onSelect,
  onRetry,
}: LeftSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleSidebar = () => setIsMobileOpen((prev) => !prev);

  const handleItemClick = (id: string | number | null) => {
    onSelect(id);
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {isMobileOpen && <div className={`${styles.overlay} `} onClick={() => setIsMobileOpen(false)} />}

      <aside className={`${styles.sidebar} ${isMobileOpen ? styles.open : ""} ${className || ""}`}>
        <div className={styles.header}>
          <button
            type="button"
            className={`${styles.burgerButton} ${isMobileOpen ? styles.open : ""}`}
            onClick={handleToggleSidebar}
            aria-label="Открыть/закрыть меню"
          >
            <span className={styles.burgerStub}>☰</span>
          </button>
          <div className={styles.appLogo}>
            <span className={styles.logoText}>Fastandeasy</span>
            <span className={styles.logoIcon}>📚</span>
          </div>
        </div>

        <nav className={styles.nav}>
          <button
            type="button"
            className={`${styles.navItem} ${styles.allWords} ${activeId === null ? styles.active : ""}`}
            onClick={() => handleItemClick(null)}
          >
            <span className={styles.icon}>🗂️</span>
            <span className={styles.title}>Все слова</span>
          </button>

          <div className={styles.divider} />

          {/* Состояние загрузки */}
          {isLoading && <div className={styles.statusMessage}>Загрузка наборов...</div>}

          {/* Состояние ошибки */}
          {!isLoading && error && (
            <div className={styles.errorBlock}>
              <span className={styles.errorText}>{error}</span>
              {onRetry && (
                <button type="button" className={styles.retryButton} onClick={onRetry}>
                  Повторить
                </button>
              )}
            </div>
          )}

          {/* Список элементов */}
          {!isLoading && !error && (
            <ul className={styles.list}>
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`${styles.navItem} ${isActive ? styles.active : ""}`}
                      onClick={() => handleItemClick(item.id)}
                    >
                      <span className={styles.icon} style={{ color: item.color }}>
                        {item.icon}
                      </span>
                      <span className={styles.title}>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>
      </aside>
    </>
  );
}

export default LeftSidebar;
