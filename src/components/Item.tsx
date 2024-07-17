import React from "react";

const Item = ({ children }: { children: React.ReactNode }) => {
  return <li className="flex text-[0.8em] ml-[10px] mb-[8px]">{children}</li>;
};

export default Item;
