function EachCard({ item, clickingYou, isOpen }) {
  return (
    <a
      href="#"
      className="block w-full p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      onClick={() => {
        clickingYou(item.id);
      }}
    >
      {!isOpen ? (
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {item.question}
        </h5>
      ) : (
        <p className="font-normal text-gray-700 dark:text-gray-400">
          {item.answer}
        </p>
      )}
    </a>
  );
}

export default EachCard;
