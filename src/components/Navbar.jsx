import React, { useEffect, useState } from 'react'
import logo from '../assets/Images/SHOP.CO.png'
import { CiSearch} from "react-icons/ci";
import { FaRegUserCircle } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from 'react-router';



const Navbar = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = window.document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <section id='ZakirNav'>
      <div className="Navbar py-4 dark:bg-[#0F172A]">
        <div className="container flex justify-between items-center">
          
          <div className="navlogo">
            <img className='dark:bg-white' src={logo} alt="logo" />
          </div>
          <div className="navItem ">
               <ul className='flex gap-6 text-[#000000] font-normal font'>
                <li><Link to={'/'}>Shop</Link></li>
                <li><Link to={'/'}>On Sale</Link></li>
                <li><Link to={'/'}>New Arrivals</Link></li>
                <li><Link to={'/'}>Brands</Link></li>
             </ul>    
          </div>         
 
          <div className="navSearch flex items-center w-[577px] h-[48px] rounded-full bg-[#F0F0F0] dark:bg-[#1E293B] px-[24px] text-[#4B5563] dark:text-white">
            <CiSearch className='text-[20px] mr-[10px] text-[#000000.40]' />
            <input className='border-0 outline-0 bg-transparent text-[#000000.40] dark:text-white' type="text" placeholder='Search in products' />
          </div>

          <div className="NavIcon flex gap-[14px] text-[24px] text-[#4B5563] dark:text-gray-200">
             <FiShoppingCart />
             <FaRegUserCircle />

          </div>

          <button
            onClick={toggleTheme}
            className='btn flex animate-pulse space-x-4 justify-center items-center bg-amber-300 w-[68px] h-[32px] rounded-full dark:bg-yellow-600'
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>

        </div>
      </div>
    </section>
  );
}

export default Navbar;
