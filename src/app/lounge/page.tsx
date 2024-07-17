"use client";

import Card from "@/components/Card";
import Next from "@/components/home/Next";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const Lounge = () => {
  const router = useRouter();

  const [showNext, setShowNext] = React.useState(false);

  useEffect(() => {
    setTimeout(() => {
      setShowNext(true);
    }, 2000);
  }, []);

  return (
    <div>
      <Card />

      {showNext && (
        <Next
          handleNext={() => {
            router.push("/role");
          }}
        />
      )}
    </div>
  );
};

export default Lounge;
