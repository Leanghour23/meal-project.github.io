import { useState } from "react"
import { FaHome } from "react-icons/fa"
import { IoPeopleCircleSharp } from "react-icons/io5"
import { MdOutlineMenuBook, MdReviews } from "react-icons/md"


function Bottombar() {
  const [isActive, setIsActive] = useState('home')
  return (
    <div className='fixed w-[92%] md:hidden bg-white bottom-4 py-3 border-gray-300 rounded-[120px] left-1/2 transform -translate-x-1/2 shadow-lg'>
      <ul className="flex items-center justify-evenly text-gray-600">
        <a href="#home" onClick={()=>setIsActive('home')}>
            <li className={isActive == 'home' ? "mx-auto transition text-orange-700 scale-110":"mx-auto transition"}>
                <p>
                  <FaHome className="mx-auto text-2xl"/>
                </p>
                Home
            </li>
        </a>
        <a href="#meun" onClick={()=>setIsActive('menu')}>
            <li className={isActive == 'menu' ? "mx-auto transition text-orange-700 scale-110":"mx-auto transition"}>
                <p>
                  <MdOutlineMenuBook className="mx-auto text-2xl"/>
                </p>
                Menu
            </li>
        </a>
        <a href="#team" onClick={()=>setIsActive('team')}>
            <li className={isActive == 'team' ? "mx-auto transition text-orange-700 scale-110":"mx-auto transition"}>
                <p>
                  <IoPeopleCircleSharp className="mx-auto text-2xl"/>
                </p>
                Team
            </li>
        </a>
        <a href="#contact" onClick={()=>setIsActive('review')}>
            <li className={isActive == 'review' ? "mx-auto transition text-orange-700 scale-110":"mx-auto transition"}>
                <p>
                  <MdReviews className="mx-auto text-2xl"/>
                </p>
                Contact
            </li>
        </a>
      </ul>
    </div>
  )
}

export default Bottombar