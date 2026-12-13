import React from "react";

interface TopBarProps {
  className?: string;
}
function TopBar({ className }: TopBarProps) {
  return <div className={`${className}`}>TopBar</div>;
}

export default TopBar;
