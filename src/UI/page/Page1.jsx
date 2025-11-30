import React from "react";

function Page1() {
  return (
    <div className="w-full md:flex justify-between items-center px-3 md:px-9 lg:px-30 lg:py-5">
        <div className="my-3 md:w-[31%] items-center">
            <h1 className="text-5xl leading-15">A Legacy of Flavor and Craft</h1>
            <p className="text-xl my-2 leading-8">Many of us can remember Sunday afternoons, walking into grandma's house where aromas would fill your heart - and soon you'd have a full belly. There is comfort in knowing the food you are about to dine on was made with love.</p>
            <button className="mt-4 px-8 py-3  text-black font-semibold rounded-4xl hover:bg-orange-500 outline-none border border-orange-600">
                Explore Dishes
        </button>
        </div>
        <div className="my-3 w-full md:w-[31%] h-[300px] md:h-[400px] lg:h-[600px] bg-gray-500">
            <img src="pic 1.jpg" alt="" className="object-cover h-full w-full" />
        </div>
        <div className="my-3 w-full md:w-[31%] h-[300px] md:h-[400px] lg:h-[600px] bg-gray-500 ">
            <img src="pic 2.jpg" alt="" className="object-cover h-full w-full" />
        </div>

    </div>
  );
}

export default Page1;
