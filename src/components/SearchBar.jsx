// import React from 'react'
import { useContext, useEffect, useState} from "react";
import { useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import {assets} from "../assets/assets";

const SearchBar = () => {

    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const location = useLocation();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      if(location.pathname.includes('Collection')) {
        setVisible(true);
      }
      else{
        setVisible(false);
      }
    }, [location]);


  return showSearch && visible ? (
    <div className = 'border-t border-b border-gray-100 bg-gray-50 text-center'>
        <div className = 'inline-flex items-center justify-center border border-gray-300 gap-2 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2 '>
            <input type="text" 
            placeholder="Search for products..." 
            className="flex-1 outline-none bg-inherit text-sm "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
            <img src={assets.search_icon} alt="Search" className="w-4" />
        </div>
        <img src={assets.cross_icon} alt="Close" className=" inline w-3 cursor-pointer" onClick={() => setShowSearch(false)} />
    </div>
  ) : null;
}

export default SearchBar