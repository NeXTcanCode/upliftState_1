import { useState } from "react";
import InputCount from "./InputCount";

function SliderInput() {
  const [input, setInput] = useState(0);

  function handleChange(e) {
    setInput(e.target.value);
  }

  return (
    <>
      <label
        htmlFor="default-range"
        className="block mb-2 text-sm font-medium text-red-500 text-center w-1/2 m-auto"
      >
        {input}
      </label>

      <input
        id="default-range"
        type="range"
        className="w-1/2 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 block m-auto"
        value={input}
        onChange={handleChange}
      />
      <InputCount sliderProps={input}></InputCount>
    </>
  );
}

export default SliderInput;
