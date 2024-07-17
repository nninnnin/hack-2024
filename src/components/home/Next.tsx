import React from "react";

const Next = ({ handleNext }: { handleNext: () => void }) => {
  return (
    <div
      className="absolute bottom-[20px] right-[20px] text-[2em]"
      onClick={handleNext}
    >
      다음
    </div>
  );
};

export default Next;
