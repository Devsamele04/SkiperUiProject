import React from "react";
import AiInput from "../ui/ai-input";

const Aiinput = () => {
  return (
    <div className="my-20 mx-auto shadow p-2 w-[61%] rounded-3xl ">
        <h2 className="text-center text-xl mb-4 font-semibold">Ask Anything...</h2>
      <div className=" mx-auto h-full p-6  rounded-3xl shadow">
        <AiInput />
      </div>
    </div>
  );
};

export default Aiinput;
