import React, { useState } from 'react';
import Buttons from './Buttons_1';

export function NavbarBusiness() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='relative bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm z-50 sticky top-0'>
      <div className='max-w-7xl mx-auto flex items-center justify-between px-6 md:px-8 py-4'>
        
        <div className='text-2xl font-black text-red-500 tracking-tight cursor-pointer'>
          Business<span className='text-gray-900'>.</span>
        </div>

        <div className='hidden md:flex items-center space-x-8 text-gray-600 font-medium text-sm tracking-wide uppercase'>
          <a href="#home" className='hover:text-red-500 transition-colors duration-200'>Home</a>
          <a href="#about" className='hover:text-red-500 transition-colors duration-200'>About</a>
          <a href="#services" className='hover:text-red-500 transition-colors duration-200'>Services</a>
          <a href="#contact" className='hover:text-red-500 transition-colors duration-200'>Contact</a>
        </div>

        <div className='hidden md:flex items-center gap-6'>
          <form className='flex items-center shadow-sm rounded-xl overflow-hidden border border-gray-200 focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all'>
            <input 
              type="text" 
              placeholder='Search...' 
              className='px-4 py-2 w-48 text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400' 
            />
            <button 
              type="submit" 
              className='px-5 py-2 bg-red-500 font-semibold text-sm text-white hover:bg-red-600 transition-colors'
            >
              Search
            </button>
          </form>
          
          <Buttons text='Get Started' variant='danger' />
        </div>

        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-red-500 focus:outline-none p-2 transition-colors"
          >
            {isOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl px-6 py-6 flex flex-col gap-6 transform origin-top transition-all duration-300 ease-in-out">
          <div className="flex flex-col gap-4 font-medium text-gray-600 text-lg">
            <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition-colors py-1">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition-colors py-1">About</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition-colors py-1">Services</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition-colors py-1">Contact</a>
          </div>
          <hr className="border-gray-100" />
          <div className="flex flex-col gap-4 items-center w-full">
            <form className='flex items-center shadow-sm rounded-xl overflow-hidden border border-gray-200 focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500 transition-all'>
            <input 
              type="text" 
              placeholder='Search...' 
              className='px-4 py-2 w-агдд text-sm outline-none bg-transparent text-gray-700 placeholder-gray-400' 
            />
            <button 
              type="submit" 
              className='px-5 py-2 bg-red-500 font-semibold text-sm text-white hover:bg-red-600 transition-colors'
            >
              Search
            </button>
          </form>
            <div className="w-full text-center [&>button]:w-full">
              <Buttons text="Get Started" variant="danger" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}