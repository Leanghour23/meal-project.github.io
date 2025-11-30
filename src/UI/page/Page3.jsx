import React from 'react'

function Page3() {
  return (
    <div>
      <div>
      <div className="w-full md:flex justify-between items-center px-3 md:px-20">
        <div className="my-3 w-full md:w-[49%] h-[300px] md:h-[400px] lg:h-[600px] bg-gray-500">
            <img src="pic 4.jpg" alt="" className="object-cover h-full" />
        </div>
        <div className="my-3 md:w-[49%] items-center">
            <h1 className="text-5xl leading-15">Passion for Quality and Taste</h1>
            <p className="text-xl my-2 leading-8">At our restaurant, every dish is prepared with fresh, high-quality ingredients and a commitment to culinary excellence. We believe dining is about more than just food—it’s about creating moments that are unforgettable.</p>
            <button className="mt-4 px-8 py-3  text-black font-semibold rounded-4xl hover:bg-orange-500 outline-none border border-orange-600">
                Read More
        </button>
        </div>
    </div>
    </div>
    </div>
  )
}

export default Page3
