import React from "react";
import { FaFacebook, FaInstagram, FaWhatsapp, FaYoutube, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white  py-8 mt-10">
      <div className="container mx-auto px-4  flex flex-col md:flex-row justify-between items-center">
        
        
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-bold">Civil Guru Ji</h2>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} All Rights Reserved</p>
        </div>

        
        <div className="flex space-x-6 text-2xl">
          <a href="https://www.facebook.com/CivilGuruG/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500">
            <FaFacebook />
          </a>
          <a href="https://www.instagram.com/civil_guru_ji/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500">
            <FaInstagram />
          </a>
          <a href="https://wa.me/yourwhatsapplink" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">
            <FaWhatsapp />
          </a>
          <a href="https://www.youtube.com/c/civilengineerstraininginstitute" target="_blank" rel="noopener noreferrer" className="hover:text-red-500">
            <FaYoutube />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400">
            <FaTwitter />
          </a>
        </div>

        
        <div className="mt-4 md:mt-0">
          <ul className="flex space-x-6 text-sm text-gray-400">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/user-details" className="hover:text-white">User Details</a></li>
            <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
