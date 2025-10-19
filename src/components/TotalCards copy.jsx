import EachCard from "./EachCard";
import { QnA } from "../utlis/QnA";
import { useState } from "react";

function TotalCards() {
  const [activeId, setActiveId] = useState(null);

  function handleClick(id) {
    setActiveId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="container mx-auto mt-10 flex flex-wrap">
      {QnA.map((item, index) => (
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/4" key={index}>
          <EachCard
            question={item.question}
            answer={item.answer}
            render={{
              question: activeId !== item.id,
              answer: activeId === item.id,
            }}
            id={item.id}
            onClick={handleClick}
          />
        </div>
      ))}
    </div>
  );
}

export default TotalCards;
