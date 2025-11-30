import React from 'react'

function Latestnews() {
  return (
    <div className="w-full py-10">
  <h2 className="text-4xl md:text-5xl font-serif text-center mb-10">
    Latest News
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8 px-4 md:px-10 lg:px-20">

    {/* Card 1 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="pic 6.jpg" alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5">
        <h3 className="text-xl">.March 12,2025</h3>
        <p className="text-gray-700 mt-1">A Taste of Tradition: The Legacy of Dynasty Recipes</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="pic 7.jpg"alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5">
        <h3 className="text-xl">.February 28, 2025</h3>
        <p className="text-gray-700 mt-1">Pairing Perfection: Beverage and Dish Combos</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="pic 8.jpg"alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5">
        <h3 className="text-xl">.February 28, 2025</h3>
        <p className="text-gray-700 mt-1">Seasonal Specials: What's New at Dynasty Restaurant</p>
      </div>
    </div>
  </div>
  <button className="mt-8 px-9 py-3  text-black font-semibold rounded-4xl hover:bg-orange-500 outline-none border border-orange-600 flex mx-auto">
          view All Blogs
    </button>
</div>
  )
}

export default Latestnews
