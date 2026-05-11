import { useState } from "react";
import "./index.css";
import Btn from "./components/Btn";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <body className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-80 bg-white rounded-3xl shadow-lg overflow-hidden relative">
          <div className="relative h-110">
            <img
              src="./public/image.jpg"
              alt="Santorini Sunset Loft"
              className="h-full w-full object-cover"
            />

            <div className="absolute top-4 right-4 bg-white/35 bg-opacity-30 backdrop-blur-2px rounded-full p-2 cursor-pointer">
              🔰
            </div>
          </div>

          <div className="p-3 h-46 bg-gradient-to-t from-gray-900 via-gray-800 to-transparent text-white absolute bottom-0 w-full rounded-b-3xl">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">Santorini Sunset Loft</h2>
              <span className="text-gray-100 font-semibold bg-gray-600/80 px-3 py-1 rounded-full">
                $890
              </span>
            </div>

            <p className="mt-2 text-gray-300 text-sm leading-tight text-left">
              Experience a cliffside loft with iconic white walls, blue domes,
              and magical sunset views.
            </p>

            <Btn />

            <button className="w-full mt-4 bg-white text-gray-900 font-semibold py-2 rounded-full hover:bg-gray-200 transition cursor-pointer">
              Book now
            </button>
          </div>
        </div>
      </body>
    </>
  );
}

export default App;
