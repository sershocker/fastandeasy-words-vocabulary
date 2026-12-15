import React, { useState } from "react";
import styles from "./LeftSidebar.module.scss";
import type { Cardset } from "@/types/Cardset";
import IconButton from "@/components/IconButton/IconButton";
import { Check, Plus, LayersPlus } from "lucide-react";

interface LeftSidebarProps {
  className?: string;
  items: Cardset[];
  activeId?: string | number | null;
  isLoading?: boolean;
  error?: string | null;
  onSelect: (id: string | number | null) => void;
  onRetry?: () => void;
  onCreateClick?: () => void; // Коллбэк открытия окна создания
}

function LeftSidebar({
  className,
  items,
  activeId = null,
  isLoading = false,
  error = null,
  onSelect,
  onRetry,
  onCreateClick,
}: LeftSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleSidebar = () => setIsMobileOpen((prev) => !prev);

  const handleItemClick = (id: string | number | null) => {
    onSelect(id);
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(false);
    }
  };

  const handleCreate = () => {
    // На планшетах/мобильных закрываем сайдбар перед открытием модалки
    if (window.innerWidth <= 1024) {
      setIsMobileOpen(false);
    }
    onCreateClick?.();
  };

  return (
    <>
      {isMobileOpen && <div className={styles.overlay} onClick={() => setIsMobileOpen(false)} />}

      {/* Кнопка вынесена за пределы aside, чтобы не уезжать вместе с ним на телефонах */}
      <button
        type="button"
        className={`${styles.burgerButton} ${isMobileOpen ? styles.open : ""}`}
        onClick={handleToggleSidebar}
        aria-label="Открыть/закрыть меню"
      >
        <span className={styles.burgerStub}>☰</span>
      </button>

      <aside className={`${styles.sidebar} ${isMobileOpen ? styles.open : ""} ${className || ""}`}>
        <div className={styles.header}>
          <div className={styles.appLogo}>
            <span className={styles.logoText}>Fastandeasy</span>
            <span className={styles.logoIcon}>📚</span>
          </div>
        </div>

        <nav className={styles.nav}>
          <IconButton
            icon="🗂️"
            text="Все слова"
            isVertical={false}
            showText={true}
            isActive={activeId === null}
            className={styles.fullWidthButton}
            onClick={() => handleItemClick(null)}
          />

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
              {items.map((item) => (
                <li key={item.id} className={styles.listItem}>
                  <IconButton
                    icon={item.icon}
                    text={item.name}
                    color={item.color}
                    isVertical={false}
                    showText={true}
                    isActive={activeId === item.id}
                    className={styles.fullWidthButton}
                    onClick={() => handleItemClick(item.id)}
                  />
                </li>
              ))}
            </ul>
          )}

          {/* Кнопка создания нового набора */}
          <>
            <div className={styles.divider} />
            <IconButton
              icon={<LayersPlus />}
              text="Новый набор"
              isVertical={false}
              showText={true}
              className={`${styles.fullWidthButton} ${styles.createButton}`}
              onClick={handleCreate}
            />
          </>
        </nav>
      </aside>
    </>
  );
}

export default LeftSidebar;
