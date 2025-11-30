import React from 'react'

function Page2() {
  return (
    <div>
      <div className="w-full md:flex justify-between items-center px-3 md:px-20">
        <div className="my-3 md:w-[49%] items-center">
            <h1 className="text-5xl leading-15">Honoring the Craft of Great Cooking</h1>
            <p className="text-xl my-2 leading-8">Our kitchen is where time-honored techniques meet fresh creativity, producing food that’s both beautiful and delicious. We create meals designed to be enjoyed together, fostering connection and building unforgettable memories around the table. With every plate we serve, we strive to deliver a masterpiece</p>
            <button className="mt-4 px-8 py-3  text-black font-semibold rounded-4xl hover:bg-orange-500 outline-none border border-orange-600">
                Read More
        </button>
        </div>
        <div className="my-3 w-full md:w-[49%] h-[300px] md:h-[400px] lg:h-[600px] bg-gray-500">
            <img src="pic 3.jpg" alt="" className="object-cover h-full"  />
        </div>

    </div>
    </div>
  )
}

export default Page2
