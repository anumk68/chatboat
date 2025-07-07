import React from "react";
import LeftPanel from "./LeftPanel";
import RightPanel from "./RightPanel";

const SuspendedAgentsTab = () => {
  return {
    leftPanel: <LeftPanel />,
    rightPanel: <RightPanel />
  };
};

export default SuspendedAgentsTab;
