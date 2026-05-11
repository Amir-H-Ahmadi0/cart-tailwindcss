import "../index.css";
const Btn = () => {
  return (
    <div className="flex flex-wrap gap-2 mt-3 text-xs">
      <button className="px-3 py-1 bg-gray-600/60 rounded-full flex items-center gap-1 cursor-pointer">
        ⭐ 4.8
      </button>
      <button className="px-3 py-1 bg-gray-600/60 rounded-full cursor-pointer ">
        Romantic Stay
      </button>
      <button className="px-3 py-1 bg-gray-600/60 rounded-full cursor-pointer">
        2 Night Trip
      </button>
    </div>
  );
};

export default Btn;
