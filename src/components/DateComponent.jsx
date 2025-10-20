import { useEffect, useState } from "react";

function DateComponent({ inputValueProps }) {
  const [inputDate, setInputDate] = useState("");

  function handleReset() {
    const currentDate = new Date();
    const formatted = `${String(currentDate.getDate()).padStart(
      2,
      "0"
    )}/${String(currentDate.getMonth() + 1).padStart(
      2,
      "0"
    )}/${currentDate.getFullYear()}`;
    setInputDate(formatted);
  }

  useEffect(() => {
    const current = new Date();
    current.setDate(current.getDate() + Number(inputValueProps)); // shift days dynamically

    const formatted = `${String(current.getDate()).padStart(2, "0")}/${String(
      current.getMonth() + 1
    ).padStart(2, "0")}/${current.getFullYear()}`;

    setInputDate(formatted);
  }, [inputValueProps]);

  return (
    <div className="container block mx-auto text-center text-lg font-medium">
      {inputDate}
      <br />
      <button
        onClick={() => {
          handleReset();
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default DateComponent;
