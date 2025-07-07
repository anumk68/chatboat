import React from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

const ChatbotsTab = () => {
  return {
    leftPanel: <LeftPanel />,
    rightPanel: <RightPanel />
  };
};

export default ChatbotsTab;
