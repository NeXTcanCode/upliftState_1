import { QnA } from "../utlis/QnA";
import EachCard from "./EachCard";
import { useState } from "react";

function TotalCards() {
  const [display, setDisplay] = useState(null);
  function handleClick(gettingIndexfromEach) {
    console.log("what is gettingIndexfromEach", gettingIndexfromEach);
    setDisplay(function (prev) {
      return prev === gettingIndexfromEach ? null : gettingIndexfromEach;
    });
  }
  console.log("what is display", display);
  return (
    <>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {QnA.map((item, index) => (
          <EachCard
            key={index}
            item={item}
            clickingYou={handleClick}
            isOpen={display === item.id}
          />
        ))}
      </div>
    </>
  );
}
export default TotalCards;
