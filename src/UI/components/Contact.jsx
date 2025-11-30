import React from 'react'

function Contact() {
  return (
    <div className="w-full  mx-auto py-10 px-4 md:px-20 mb-12">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        
        {/* Left Image */}
        <img src="pic 9.jpg" alt="Food" className="w-full  object-cover" />
        
        {/* Right Content */}
        <div className="space-y-10">
          
          {/* Visit Us */}
          <div>
            <h2 className="text-3xl font-semibold mb-3">Visit Us</h2>
            <p className="text-lg">3891 Ranchview Dr. Richardson, California 62639</p>
            <p className="text-lg mt-2">hello@example.com</p>
            <p className="text-lg mt-1">(239) 555-0108</p>
          </div>

          {/* Opening Hours */}
          <div>
            <h2 className="text-3xl font-semibold mb-3">Opening Hours</h2>
            <p className="text-lg">Open: 09:00 am – 01:00 pm</p>
            <p className="text-lg mt-2">Weekend: 10:00 am – 02:00 am</p>
          </div>

          {/* Follow Us */}
          <div>
            <h2 className="text-3xl font-semibold mb-3">Follow Us</h2>
            <ul className="space-y-1 text-lg">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Twitter</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact
