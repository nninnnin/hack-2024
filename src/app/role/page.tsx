"use client";

import { nameState } from "@/atoms";
import { NAMES, Roles } from "@/constants";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useRecoilState, useRecoilValue, useResetRecoilState } from "recoil";

const ROLE_COMPONENTS = {
  [Roles.TechnicalMaster]: React.lazy(() => import("@/components/roles/Tech")),
  [Roles.BusinessMaster]: React.lazy(
    () => import("@/components/roles/Business")
  ),
  [Roles.VisualMaster]: React.lazy(() => import("@/components/roles/Visual")),
  [Roles.Moderator]: React.lazy(() => import("@/components/roles/Moderator")),
};
const RolePage = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [name, setName] = useRecoilState(nameState);

  const resetName = () => {
    setName("");
  };

  const router = useRouter();

  if (!isClient || !name) return <></>;

  const role = NAMES[name as keyof typeof NAMES]?.role;

  const RoleComponent = ROLE_COMPONENTS[role];

  return (
    <div
      className={clsx(
        "text-[2em]",
        "h-full",
        "relative",
        role === Roles.VisualMaster && "bg-black"
      )}
    >
      <RoleComponent />

      <button
        onClick={() => {
          if (!confirm("다시 시작할까요?")) return;

          // reset name and redirect to home
          resetName();

          location.href = "/";
        }}
        className="bg-transparent w-[50px] h-[50px] absolute right-0 bottom-0"
      ></button>
    </div>
  );
};

export default RolePage;
