import React from 'react'

function Bookingtable() {
  return (
    <div>
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 px-6 lg:px-20 py-16 gap-10">

  {/* LEFT SIDE FORM */}
  <div>
    <h1 className="text-4xl md:text-6xl font-serif leading-tight mb-10">
      Book Your Table for a<br />Great Experience
    </h1>

    <form className="space-y-6 max-w-xl">

      {/* Full Name */}
      <div>
        <label className="text-gray-700">Full Name</label>
        <input
          type="text"
          className="w-full border-b border-gray-400 focus:outline-none py-2"
        />
      </div>

      {/* Date + Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="text-gray-700">Date</label>
          <input
            type="date"
            className="w-full border-b border-gray-400 focus:outline-none py-2"
          />
        </div>

        <div>
          <label className="text-gray-700">Time</label>
          <input
            type="time"
            className="w-full border-b border-gray-400 focus:outline-none py-2"
          />
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="text-gray-700">Email</label>
          <input
            type="email"
            className="w-full border-b border-gray-400 focus:outline-none py-2"
          />
        </div>

        <div>
          <label className="text-gray-700">Phone</label>
          <input
            type="text"
            className="w-full border-b border-gray-400 focus:outline-none py-2"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        className="px-10 py-3 border border-orange-600 text-orange-600 rounded-full hover:bg-orange-400 hover:text-black transition-all "
      >
        Submit
      </button>
    </form>
  </div>

  {/* RIGHT SIDE IMAGE */}
  <div className="w-full h-full">
    <img src="pic 5.jpg" alt="Dish" className="w-full h-full object-cover rounded-lg"/>
  </div>
</div>

    </div>
  )
}

export default Bookingtable
