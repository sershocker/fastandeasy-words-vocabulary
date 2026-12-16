import React, { useState, useEffect } from "react";
import styles from "./CreateCardsetModal.module.scss";
import { CARDSET_COLORS, CARDSET_ICONS, MAX_NAME_LENGTH, MAX_DESCRIPTION_LENGTH } from "./constants";
import { createCardset } from "@/api/createCardset";
import { updateCardset } from "@/api/updateCardset";
import { deleteCardset } from "@/api/deleteCardset";
import type { Cardset } from "@/types/Cardset";

interface CreateCardsetModalProps {
  initialData?: Cardset | null;
  onClose: () => void;
  onSuccess: () => void;
  onDelete?: (deletedId: number | string) => void;
}

export const CreateCardsetModal: React.FC<CreateCardsetModalProps> = ({
  initialData = null,
  onClose,
  onSuccess,
  onDelete,
}) => {
  const isEditMode = Boolean(initialData);

  const [name, setName] = useState(initialData?.name ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [selectedColor, setSelectedColor] = useState(initialData?.color || CARDSET_COLORS[0]);
  const [selectedIcon, setSelectedIcon] = useState(
    typeof initialData?.icon === "string" ? initialData.icon : CARDSET_ICONS[0],
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(initialData?.name ?? "");
    setDescription(initialData?.description ?? "");
    setSelectedColor(initialData?.color || CARDSET_COLORS[0]);
    setSelectedIcon(typeof initialData?.icon === "string" ? initialData.icon : CARDSET_ICONS[0]);
    setError(null);
  }, [initialData]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, isSubmitting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Введите название набора");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const payload = {
      name: trimmedName,
      description,
      color: selectedColor,
      icon: selectedIcon,
    };

    try {
      if (isEditMode && initialData) {
        await updateCardset(initialData.id, payload);
      } else {
        await createCardset(payload);
      }
      onSuccess();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : isEditMode ? "Не удалось обновить набор" : "Не удалось создать набор",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initialData || isSubmitting) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await deleteCardset(initialData.id);
      onDelete?.(initialData.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось удалить набор");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="cardset-modal-title">
      <div className={styles.header}>
        <div className={styles.headerTitleGroup}>
          <span className={styles.previewBadge} style={{ backgroundColor: `${selectedColor}22`, color: selectedColor }}>
            {selectedIcon}
          </span>
          <h2 id="cardset-modal-title" className={styles.title}>
            {isEditMode ? "Редактирование набора" : "Новый набор слов"}
          </h2>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Закрыть окно"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="cardset-name" className={styles.label}>
              Название <span className={styles.required}>*</span>
            </label>
            <span className={styles.counter}>
              {name.length}/{MAX_NAME_LENGTH}
            </span>
          </div>
          <input
            id="cardset-name"
            type="text"
            className={styles.input}
            placeholder="Например: Фразовые глаголы или IT English"
            value={name}
            maxLength={MAX_NAME_LENGTH}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            disabled={isSubmitting}
            autoFocus
          />
        </div>

        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="cardset-description" className={styles.label}>
              Описание
            </label>
            <span className={styles.counter}>
              {description.length}/{MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
          <textarea
            id="cardset-description"
            className={styles.textarea}
            placeholder="Краткое описание темы набора (необязательно)"
            value={description}
            maxLength={MAX_DESCRIPTION_LENGTH}
            rows={3}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className={styles.field}>
          <span className={styles.label}>Цвет набора</span>
          <div className={styles.colorGrid} role="radiogroup" aria-label="Цвет набора">
            {CARDSET_COLORS.map((color) => {
              const isSelected = selectedColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`${styles.colorOption} ${isSelected ? styles.selectedColor : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                  disabled={isSubmitting}
                  title={color}
                />
              );
            })}
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.label}>Иконка</span>
          <div className={styles.iconGrid} role="radiogroup" aria-label="Иконка набора">
            {CARDSET_ICONS.map((icon) => {
              const isSelected = selectedIcon === icon;
              return (
                <button
                  key={icon}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`${styles.iconOption} ${isSelected ? styles.selectedIcon : ""}`}
                  style={isSelected ? { borderColor: selectedColor, backgroundColor: `${selectedColor}1a` } : undefined}
                  onClick={() => setSelectedIcon(icon)}
                  disabled={isSubmitting}
                >
                  {icon}
                </button>
              );
            })}
          </div>
        </div>

        {error && <div className={styles.errorMessage}>{error}</div>}

        <div className={styles.actions}>
          {isEditMode && (
            <button type="button" className={styles.deleteButton} onClick={handleDelete} disabled={isSubmitting}>
              Delete
            </button>
          )}

          <div className={styles.rightActions}>
            <button type="button" className={styles.cancelButton} onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className={styles.createButton} disabled={isSubmitting || !name.trim()}>
              {isSubmitting ? (isEditMode ? "Saving..." : "Creating...") : isEditMode ? "Save" : "Create"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateCardsetModal;
