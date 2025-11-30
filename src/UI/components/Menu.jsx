import React, { useEffect, useState } from "react";
import Menu from "../components/Menu";

function Menu() {
  const [arr, setArr] = useState([]);

  const API_URL = `https://meal-db-sandy.vercel.app/meals`;
  const API_KEY = "71c41531-9bf9-49e3-9000-f578f33a5ecc";

  useEffect(() => {
    async function fetchMeal() {
      try {
        const res = await fetch(API_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "X-DB-NAME": API_KEY,
          },
        });

        const data = await res.json();
        setArr(data);
      } catch (e) {
        console.log(e);
      }
    }

    fetchMeal();
  }, []);

  return (
    <div className="px-3 md:px-9 lg:px-20">
      <h2 className="text-4xl font-semibold mb-6 flex justify-center underline">
        Menu
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {arr.map((v, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            {/* Image */}
            <div className="h-56 w-full overflow-hidden">
              <img
                src={v.mealThumb}
                alt={v.meal}
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {v.meal}
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                {v.description || "A delicious meal prepared fresh."}
              </p>

              {/* Add to Cart Button */}
              <button className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
