"use client";

import React, { useEffect, useState } from "react";
import { nameState } from "@/atoms";
import { useRecoilValue } from "recoil";
import { NAMES, ROLE_COLORS, Roles } from "@/constants";
import clsx from "clsx";

const Card = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const name = useRecoilValue(nameState);

  if (!isClient) return <></>;

  const role = NAMES[name as keyof typeof NAMES].role;

  const roleColor = ROLE_COLORS[role];

  console.log(roleColor);

  return (
    <div
      className={clsx(
        role === Roles.VisualMaster && "bg-black",
        "w-[70vw] aspect-[90/50]",
        "rotate360",
        "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      )}
    >
      <div
        className={clsx(
          "w-[70vw] aspect-[90/50]",
          `text-[${roleColor}] text-[2em]`,
          "shadow-md",
          "flipcard"
        )}
      >
        <div className="absolute top-[4px] left-[6px]">{name}</div>
        <div className="absolute bottom-[4px] right-[6px]">
          {NAMES[name as keyof typeof NAMES].role}
        </div>
      </div>
    </div>
  );
};

export default Card;
