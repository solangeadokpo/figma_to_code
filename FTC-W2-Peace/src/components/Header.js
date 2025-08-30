import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="p-4 border-b border-gray-800 relative">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <img src="/icon/Logo.png" alt="Spend.In Logo" className="h-8 mr-2" />
          <span className="text-white font-bold text-xl">Spend.In</span>
        </div>

        <nav className="hidden md:flex space-x-6 items-center">
          <a href="/products" className="text-gray-300 hover:text-white">Products</a>
          <a href="/benefit" className="text-gray-300 hover:text-white">Benefit</a>
          <a href="/how-it-works" className="text-gray-300 hover:text-white">How it Works</a>
          <a href="/pricing" className="text-gray-300 hover:text-white">Pricing</a>
          <a href="/company" className="text-gray-300 hover:text-white">Company</a>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <a href="/" className="text-gray-300 hover:text-white">Login</a>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700">Get Demo</button>
        </div>

        {/* Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-gray-900/90 backdrop-blur-sm z-20">
          <nav className="flex flex-col items-center space-y-4 py-8">
            <a href="/products" className="text-gray-300 hover:text-white">Products</a>
            <a href="/benefit" className="text-gray-300 hover:text-white">Benefit</a>
            <a href="/how-it-works" className="text-gray-300 hover:text-white">How it Works</a>
            <a href="/pricing" className="text-gray-300 hover:text-white">Pricing</a>
            <a href="/company" className="text-gray-300 hover:text-white">Company</a>
            <a href="/" className="text-gray-300 hover:text-white">Login</a>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 w-3/4">Get Demo</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
