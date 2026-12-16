import React from "react";
import { type CSSProperties } from "react";
import styles from "./TopBar.module.scss";
import IconButton from "@/components/IconButton/IconButton";
import { UserRound, PenLine } from "lucide-react";
import type { Cardset } from "@/types/Cardset";

interface TopBarProps {
  className?: string;
  item: Cardset | null;
  onEditClick?: () => void;
}
function TopBar({ className, item, onEditClick }: TopBarProps) {
  return (
    <div
      style={item?.color ? ({ "--bg-color": item?.color } as CSSProperties) : undefined}
      className={`${className} ${styles.topBar}`}
    >
      <div className={`${styles.centerPanel}`}>
        {item?.id === "all-words" || (
          <IconButton
            icon={<PenLine />}
            text="Edit"
            color="FFF"
            isVertical
            showText={false}
            isRound
            isActive
            onClick={onEditClick}
          />
        )}
        <span className={styles.cardsetIcon}>{item?.icon}</span>
        <span className={`${styles.cardsetTitle}`}>{item?.name}</span>
        <div className={`${styles.cardsetDescription}`}>{item?.description}</div>
      </div>
      <div className={`${styles.rightPanel}`}>
        <IconButton icon={<UserRound />} text="Log in" color="FFF" isVertical showText={false} isRound isActive />
      </div>
    </div>
  );
}

export default TopBar;
