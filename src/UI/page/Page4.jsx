import React from 'react'

function Page4() {
  return (
    <div className="w-full py-10">
  <h2 className="text-4xl md:text-5xl font-serif text-center mb-10">
    Meet Our Chef
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 md:px-10 lg:px-20">

    {/* Card 1 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="Chef1.jpg" alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold font-serif">Michael Gordon</h3>
        <p className="text-gray-600 mt-1">Assistant Chef</p>
      </div>
    </div>

    {/* Card 2 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="Chef2.jpg"alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold font-serif">Milton Bryant</h3>
        <p className="text-gray-600 mt-1">Chef</p>
      </div>
    </div>

    {/* Card 3 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="Chef3.jpg"alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold font-serif">Elisa Brinegarer</h3>
        <p className="text-gray-600 mt-1">Executive Chef</p>
      </div>
    </div>

    {/* Card 4 */}
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src="Chef4.jpg"alt="Chef"className="w-full h-[350px] object-cover"/>
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold font-serif">Esther Howard</h3>
        <p className="text-gray-600 mt-1">Chef de Cuisine</p>
      </div>
    </div>

  </div>
</div>

  )
}

export default Page4
