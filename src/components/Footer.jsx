// import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <>
        <div className = 'flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-20 text-sm py-10'>
            <div >
                <img className='w-32 mb-5' src={assets.logo} alt="Logo" />
                <p className = 'w-full md:w-2/3 text-gray-600'>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit sed, officia, explicabo dolores ipsa exercitationem fuga est ad optio cum laborum incidunt itaque consequatur eveniet sunt. Laboriosam iure ea perferendis.
                    
                </p>
            </div>

            <div>
                <p className='font-bold text-xl mb-5'>COMPANY</p>
                <ul className='text-gray-600 flex flex-col gap-1'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            <div>
                <p className='font-bold text-xl mb-5'>GET IN TOUCH</p>
                <p className='text-gray-600'>Hostel A, IET Davv, INDORE<br />Madhya Pradesh, INDIA 452020<br />Email: info@forever.com<br />Phone: (123) 456-7890</p>
            </div>

        </div>

        <div>
            <hr/>
            <p className='text-center font-medium text-gray-800 text-sm py-5'>© 2024 Forever. All rights reserved.</p>
        </div>

    </>
  )
}

export default Footer