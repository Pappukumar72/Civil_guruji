
import React, { useState } from "react";
import user from "../assets/user.png";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi"; 

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-600 h-16 w-full fixed top-0 left-0 z-50 shadow-md">
      <div className="container mx-auto px-6 h-full flex items-center justify-between relative">
        
        
        <div className="ml-5 md:ml-20">
          <Link to="/">
            <img src={user} alt="Logo" className="w-12 h-12 object-contain" />
          </Link>
        </div>

       
        <nav className="hidden md:flex space-x-10 text-lg font-medium absolute right-[50px]">
          <Link to="/" className="text-gray-950 hover:text-white font-medium">
            Home
          </Link>
          <Link to="/user-details" className="text-gray-950 hover:text-white font-medium">
            Details
          </Link>
        </nav>

        
        <div className="md:hidden absolute right-6">
          <button onClick={() => setIsOpen(!isOpen)} className="text-3xl text-white">
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      
      {isOpen && (
        <div className="md:hidden bg-blue-700 w-full py-4 space-y-4 text-center">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block text-white font-medium"
          >
            Home
          </Link>
          <Link
            to="/user-details"
            onClick={() => setIsOpen(false)}
            className="block text-white font-medium"
          >
            Details
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;


