import React from 'react'
import Button from '../Utils/Button'

function Hero() {
  return (
    <div className='w-full lg:flex justify-between items-center px-3 md:px-9 lg:px-30 lg:py-5'>
      {/* image content */}
      <div className="w-full lg:w-[49%] h-[400px] lg:h-[600px] bg-white">
        <img src="stack.jpeg" alt="" className='w-full h-full object-cover' />
      </div>
      {/* text content */}
      <div className="my-3 lg:w-[49%]">
        <h1 className='text-5xl leading-15'>Where Every Meal Feels Like Home</h1>
        <p className='text-xl my-2 leading-8'>At Mezze Restaurant, we blend tradition and innovation to bring you a menu full of flavorful dishes.</p>
      
        <Button classData={'hover:bg-orange-600 hover:text-white border border-orange-600 text:orange'}>
          Explore Dishes
          </Button>
        <div className="md:flex my-6 justify-between">
            <div className="md:w[49%] flex items-center my-3">
              <div className="w-30 h-30 bg-gray-500">
              <img src="Vegetable Lasagna.jpg" alt="" />
              </div>
              <div className="ms-3">
                <p className="text-3xl ">House Tea</p>
                <p className="text-2xl font-semibold">$2.80</p>
              </div>
            </div>
            <div className="md:w[49%] flex items-center my-3">
              <div className="w-30 h-30 bg-gray-500">
              <img src="Garlic Bread.jpg" alt="" />
              </div>
              <div className="ms-3">
                <p className="text-3xl ">Garlic Bread</p>
                <p className="text-2xl font-semibold">$2.80</p>
              </div>
            </div>
        </div>
      </div>
    </div>
    
  )
}

export default Hero
