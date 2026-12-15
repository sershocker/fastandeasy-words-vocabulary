import { type ReactNode } from "react";
import { type CSSProperties } from "react";
import styles from "./IconButton.module.scss";

export interface IconButtonProps {
  icon: ReactNode;
  text: string;
  color?: string;
  /** true — иконка сверху, текст снизу по центру; false — иконка слева, текст справа */
  isVertical?: boolean;
  /** Управляет видимостью текста (плавное скрытие/появление или полное исключение) */
  showText?: boolean;
  isActive?: boolean;
  isRound?: boolean;
  className?: string;
  onClick?: () => void;
}

function IconButton({
  icon,
  text,
  color = "#ffffff29",
  isVertical = false,
  showText = true,
  isRound = false,
  isActive = false,
  className = "",
  onClick,
}: IconButtonProps) {
  return (
    <button
      type="button"
      style={color ? ({ "--btn-color": color } as CSSProperties) : undefined}
      className={[
        styles.button,
        isVertical ? styles.vertical : styles.horizontal,
        isActive ? styles.active : "",
        !showText ? styles.textHidden : "",
        isRound ? styles.round : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
      title={!showText ? text : undefined}
    >
      <span className={styles.icon}>{icon}</span>
      <span className={styles.text}>{text}</span>
    </button>
  );
}

export default IconButton;
