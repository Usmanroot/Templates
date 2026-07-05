import React, { useState } from 'react';
import Btn3d from './Btn3d';

export function NavbarGaming() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="relative bg-zinc-900 border-b-4 border-zinc-800 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 uppercase italic">
          CyberPlay
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-zinc-400 uppercase tracking-widest">
          <a href="#games" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-purple-500 py-1">Игры</a>
          <a href="#market" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-purple-500 py-1">Маркет</a>
          <a href="#clans" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-purple-500 py-1">Кланы</a>
        </div>
        <div className="hidden md:block">
          <Btn3d text="Подключить кошелек" variant="success" />
        </div>
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-zinc-400 hover:text-purple-400 transition-colors focus:outline-none p-2"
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
        <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-950 border-b-4 border-zinc-800 px-6 py-6 flex flex-col gap-6 shadow-2xl">
          <div className="flex flex-col gap-4 text-base font-bold text-zinc-400 uppercase tracking-wider">
            <a 
              href="#games" 
              onClick={() => setIsOpen(false)} 
              className="hover:text-white transition-colors py-2 border-l-2 border-transparent hover:border-purple-500 pl-3"
            >
              Игры
            </a>
            <a 
              href="#market" 
              onClick={() => setIsOpen(false)} 
              className="hover:text-white transition-colors py-2 border-l-2 border-transparent hover:border-purple-500 pl-3"
            >
              Маркет
            </a>
            <a 
              href="#clans" 
              onClick={() => setIsOpen(false)} 
              className="hover:text-white transition-colors py-2 border-l-2 border-transparent hover:border-purple-500 pl-3"
            >
              Кланы
            </a>
          </div>
          <div className="h-[2px] bg-zinc-800/60 w-full" />
          <div className="w-full text-center [&>button]:w-full pb-2">
            <Btn3d text="Подключить кошелек" variant="success" />
          </div>
        </div>
      )}
    </nav>
  );
}