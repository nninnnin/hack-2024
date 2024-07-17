"use client";

import clsx from "clsx";
import { useRecoilState } from "recoil";

import { nameState } from "@/atoms";
import Next from "@/components/home/Next";
import { useEffect, useState } from "react";
import { NAMES } from "@/constants";
import { useRouter } from "next/navigation";

export default function Home() {
  const [name, setName] = useRecoilState(nameState);

  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const hasName = name !== "";
    const isNameValid = Object.keys(NAMES).includes(name);

    if (hasName && isNameValid) {
      router.push("/lounge");
    } else {
      setHasMounted(true);
    }
  }, []);

  const router = useRouter();

  if (!hasMounted) return <></>;

  return (
    <div
      className={clsx("w-screen h-full", "flex justify-center items-center")}
    >
      <input
        className="placeholder:text-center text-center text-[2em]"
        placeholder="이름을 입력하세요"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      {hasMounted && name ? (
        <Next
          handleNext={() => {
            const names = Object.keys(NAMES);

            const isNameValid = names.includes(name);

            if (!isNameValid) {
              alert("이름을 다시 확인해주세요");
              return;
            }

            router.push("/lounge");
          }}
        />
      ) : (
        <></>
      )}
    </div>
  );
}
