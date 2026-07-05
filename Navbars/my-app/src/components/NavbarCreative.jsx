import React, { useState } from 'react';
import Btn3d from './Btn3d';

export function NavbarCreative() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="max-w-6xl mx-auto my-4 mx-4 px-6 py-3 bg-amber-50 rounded-2xl border-2 border-amber-900/10 flex flex-col justify-between transition-all duration-300">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎨</span>
          <span className="font-bold text-amber-950 text-lg">ArtCraft</span>
        </div>
        <div className="hidden md:flex items-center gap-6 font-semibold text-amber-900/80">
          <a href="#courses" className="hover:text-amber-950 transition-colors">Курсы</a>
          <a href="#gallery" className="hover:text-amber-950 transition-colors">Галерея</a>
          <a href="#blog" className="hover:text-amber-950 transition-colors">Блог</a>
        </div>
        <div className="hidden md:block">
          <Btn3d text="Записаться" variant="warning" />
        </div>
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-amber-900/80 hover:text-amber-950 focus:outline-none p-1 rounded-lg hover:bg-amber-100 transition-colors"
          >
            {isOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden w-full flex flex-col gap-5 pt-5 pb-2 border-t border-amber-900/10 mt-3 animate-fadeIn">
          <div className="flex flex-col gap-3 font-semibold text-amber-900/80 text-center text-base">
            <a href="#courses" onClick={() => setIsOpen(false)} className="hover:text-amber-950 py-1 transition-colors">Курсы</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="hover:text-amber-950 py-1 transition-colors">Галерея</a>
            <a href="#blog" onClick={() => setIsOpen(false)} className="hover:text-amber-950 py-1 transition-colors">Блог</a>
          </div>
          <div className="h-[1px] bg-amber-900/10 w-full" />
          <div className="w-full text-center [&>button]:w-full px-2">
            <Btn3d text="Записаться" variant="warning" />
          </div>
        </div>
      )}
    </nav>
  );
}