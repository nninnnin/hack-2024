import React from "react";

const SubHeader = ({ children }: { children: React.ReactNode }) => {
  return <h2 className="ml-[10px] mb-[6px]">{children}</h2>;
};

export default SubHeader;
