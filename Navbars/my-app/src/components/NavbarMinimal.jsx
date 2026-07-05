import React, { useState } from 'react';
import Btn3d from './Btn3d';

export function NavbarMinimal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-white border-b border-gray-100 shadow-sm z-50">
      <div className="flex items-center justify-between px-6 md:px-8 py-4">
        <div className="text-xl font-black text-indigo-600 tracking-wider">
          CORE.AI
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <a href="#features" className="hover:text-indigo-600 transition-colors">Возможности</a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">Тарифы</a>
          <a href="#docs" className="hover:text-indigo-600 transition-colors">Документация</a>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <button className="text-gray-600 font-medium hover:text-gray-900 transition-colors px-4 py-2">
            Войти
          </button>
          <Btn3d text="Начать бесплатно" variant="primary" />
        </div>
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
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
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl px-6 py-6 flex flex-col gap-6 animate-fadeIn">
          <div className="flex flex-col gap-4 font-medium text-gray-600 text-lg">
            <a href="#features" onClick={() => setIsOpen(false)} className="hover:text-indigo-600 transition-colors py-1">Возможности</a>
            <a href="#pricing" onClick={() => setIsOpen(false)} className="hover:text-indigo-600 transition-colors py-1">Тарифы</a>
            <a href="#docs" onClick={() => setIsOpen(false)} className="hover:text-indigo-600 transition-colors py-1">Документация</a>
          </div>
          <hr className="border-gray-100" />
          <div className="flex flex-col gap-4 items-center w-full">
            <button className="w-full text-gray-600 font-medium hover:text-gray-900 transition-colors py-3 text-center">
              Войти
            </button>
            <div className="w-full text-center [&>button]:w-full">
              <Btn3d text="Начать бесплатно" variant="primary" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}