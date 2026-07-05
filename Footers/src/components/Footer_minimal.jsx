import React from 'react';

export default function Footer_minimal() {
  return (
    <footer className="bg-neutral-900 text-neutral-400 py-8 px-4 border-t border-neutral-800">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Левая часть: Копирайт */}
        <div className="text-sm text-center md:text-left">
          <p>© {new Date().getFullYear()} File. Все права защищены.</p>
        </div>

        {/* Правая часть: Ссылки */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <a href="#privacy" className="hover:text-white transition-colors">Политика конфиденциальности</a>
          <a href="#terms" className="hover:text-white transition-colors">Условия использования</a>
          <a href="#contact" className="hover:text-white transition-colors">Контакты</a>
        </div>
      </div>
    </footer>
  );
}