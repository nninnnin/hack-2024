import React from "react";

const Header = ({ children }: { children: React.ReactNode }) => {
  return <h1 className="text-[1.5em] ml-[10px]">{children}</h1>;
};

export default Header;
