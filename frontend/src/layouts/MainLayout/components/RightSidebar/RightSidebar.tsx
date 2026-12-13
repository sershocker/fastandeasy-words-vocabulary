import React from "react";

interface RightSidebarProps {
  className?: string;
}
function RightSidebar({ className }: RightSidebarProps) {
  return <div className={`${className}`}>RightSidebar</div>;
}

export default RightSidebar;
