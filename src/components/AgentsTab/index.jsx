import React from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

const AgentsTab = () => {
  return {
    leftPanel: <LeftPanel />,
    rightPanel: <RightPanel />
  };
};

export default AgentsTab;
