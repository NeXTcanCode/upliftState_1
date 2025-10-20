import { useState } from "react";
import DateComponent from "./DateComponent";

function InputCount({ sliderProps }) {
  const clickValue = {
    minus: -1,
    plus: +1,
  };

  const [inputValue, setInputValue] = useState(0);

  function handleClick(type) {
    setInputValue(function (prev) {
      return (
        Number(prev) +
        (Number(sliderProps) !== 0
          ? clickValue[type] * Number(sliderProps)
          : clickValue[type])
      );
    });
  }

  function handleChange(p) {
    setInputValue(function () {
      return p.target.value;
    });
  }

  console.log(clickValue.minus);
  console.log(clickValue.plus);
  return (
    <>
      <div className="flex justify-center items-center gap-2 py-10">
        <button
          onClick={() => handleClick("minus")}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          -
        </button>

        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          className="w-16 text-center border border-gray-300 rounded"
        />

        <button
          onClick={() => handleClick("plus")}
          className="px-3 py-1 bg-green-500 text-white rounded"
        >
          +
        </button>
      </div>
      <DateComponent inputValueProps={inputValue}></DateComponent>
    </>
  );
}
export default InputCount;
