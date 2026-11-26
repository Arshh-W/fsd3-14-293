const MyButton = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <button
      className="rounded bg-black px-4 py-2 font-semibold text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      onClick={handleClick}
      type="button"
    >
      Click Me
    </button>
  );
};

const Event = ({ event }) => {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <MyButton />
      <h2 className="mb-2 mt-4 text-2xl font-semibold">{event.title}</h2>
      <p className="text-gray-600">{event.date}</p>
      <p className="text-gray-600">{event.location}</p>
    </article>
  );
};

export default Event;