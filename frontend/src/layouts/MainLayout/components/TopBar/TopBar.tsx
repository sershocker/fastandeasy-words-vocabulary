import React from "react";
import styles from "./TopBar.module.scss";
import IconButton from "@/components/IconButton/IconButton";
import { UserRound } from "lucide-react";

interface TopBarProps {
  className?: string;
}
function TopBar({ className }: TopBarProps) {
  return (
    <div className={`${className} ${styles.topBar}`}>
      <div className={`${styles.centerPanel}`}>
        <span className={styles.cardsetIcon}>🗂️</span>
        <span className={`${styles.cardsetTitle}`}>All words</span>
      </div>
      <div className={`${styles.rightPanel}`}>
        <IconButton icon={<UserRound />} text="Log in" color="FFF" isVertical showText={false} isRound isActive />
      </div>
    </div>
  );
}

export default TopBar;
