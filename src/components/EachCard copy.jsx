function EachCard({ question, answer, render, onClick, index }) {
  console.log("what is onclick", onclick);
  return (
    <>
      {render.question && (
        <a
          href="#"
          onClick={() => onClick(index)}
          className="block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 m-1"
        >
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {question}
          </h5>
        </a>
      )}

      {render.answer && (
        <p className="font-normal text-gray-700 dark:text-gray-400">{answer}</p>
      )}
    </>
  );
}

export default EachCard;
