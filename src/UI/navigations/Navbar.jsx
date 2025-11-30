import React from 'react';
import Logo from '../Utils/logo';

function Navbar() {
	return (
            <div className='w-full py-4 px-3 md:px-9 lg:px-30'>
            <div className="flex justify-between items-center">
                <Logo />

                <div className="flex items-center">
                    <ul className=' hidden md:flex'>
                        <a href="#home">
                            <li className='mx-4 hover:underline underline-offset-1'>Home</li>
                        </a>
                        <a href="#meun">
                            <li className='mx-4 hover:underline underline-offset-1'>Meun</li>
                        </a>
                        <a href="#team">
                            <li className='mx-4 hover:underline underline-offset-1'>Team</li>
                        </a>
                        <a href="#contact">
                            <li className='mx-4 hover:underline underline-offset-1'>Contact</li>
                        </a>
                    </ul>
                    <a href="#book">
                    <button className='py-2 px-3 bg-white border border-gray-300 rounded-4xl shadow-lg hover:bg-gray-200 transition animate-pulse'>
                        Booking Table
                    </button>
                </a>
                </div>
            </div>
        </div>
    )
}
export default Navbar;
