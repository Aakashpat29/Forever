import {useState} from 'react'
import { assets } from "../assets/assets"
import { Link, NavLink } from "react-router-dom"
import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {

  const [visible, setVisible] = useState(false);
  const { setShowSearch, getCartCount } = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between py-5 font-medium">
        <Link to="/">
          <img src={assets.logo} alt="logo" className="w-36" />
        </Link>

        <ul className="hidden sm:flex text-lg gap-8 text-gray-600 font-bold items-center cursor-pointer">
            <NavLink className="flex flex-col items-center gap-1 hover:text-gray-900 hover:translate-y-1 transition-all duration-200" to="/">
              <p>Home</p>
              <hr className="w-full border-none h-[1.5px] bg-gray-600 hidden" />
            </NavLink>
            <NavLink className="flex flex-col items-center gap-1 hover:text-gray-900 hover:translate-y-1 transition-all duration-200" to="/About">
              <p>About</p>
              <hr className="w-full border-none h-[1.5px] bg-gray-600 hidden" />
            </NavLink>
            <NavLink className="flex flex-col items-center gap-1 hover:text-gray-900 hover:translate-y-1 transition-all duration-200" to="/Collection">
              <p>Collection</p>
              <hr className="w-full border-none h-[1.5px] bg-gray-600 hidden" />
            </NavLink>
            <NavLink className="flex flex-col items-center gap-1 hover:text-gray-900 hover:translate-y-1 transition-all duration-200" to="/Contact">
              <p>Contact</p>
              <hr className="w-full border-none h-[1.5px] bg-gray-600 hidden" />
            </NavLink>   
        </ul>

        <div className="flex items-center gap-10">
            <img src={assets.search_icon} alt="search" className="w-5 cursor-pointer" onClick={() => setShowSearch(true)} />

            <div className="group relative">
              <Link to={'/login'}><img src={assets.profile_icon} alt="profile" className="w-5 cursor-pointer" /></Link>
              <div className="group-hover:block hidden absolute dropdownmenu pt-4 right-0">
                <div className="flex flex-col gap-2 px-5 bg-slate-100 text-gray-500 shadow-lg rounded-md py-2 w-40">
                    <p className="cursor-pointer hover:text-black">My Account</p>
                    <p className="cursor-pointer hover:text-black">Orders</p>
                    <p className="cursor-pointer hover:text-black">Logout</p>
                </div>
                
              </div>
            </div>

            <Link to="/Cart" className="relative">
              <img src={assets.cart_icon} alt="cart" className="w-5 min-w-5 cursor-pointer" />
              <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
            </Link>

            <img onClick={() => setVisible(true)} src={assets.menu_icon} alt="menu" className="w-5 cursor-pointer sm:hidden" />

        </div>

        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "w-0"}`}>
            <div className = 'flex flex-col text-gray-600'>
              <div onClick={() => setVisible(false)} className = 'flex items-center gap-4 p-3 cursor-pointer'>
                <img src={assets.dropdown_icon} alt="logo" className="h-4 rotate-180" />
                <p>Back</p>
              </div>

              <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to="/">HOME</NavLink>
              <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to="/About">About</NavLink>
              <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to="/Collection">Collection</NavLink>
              <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to="/Contact">Contact</NavLink>

            </div>   
        </div>

    </div>
  )
}

export default Navbar