import React from 'react';

export default function Footer_cybertech() {
  return (
    <footer className="bg-black text-emerald-500 font-mono py-10 px-4 border-t border-emerald-900/50 relative">
      {/* Декоративный угловой элемент в стиле HUD */}
      <div className="absolute top-0 left-4 w-8 h-[2px] bg-emerald-400"></div>
      <div className="absolute top-0 left-4 w-[2px] h-2 bg-emerald-400"></div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Логотип со статус-индикатором */}
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-white font-bold tracking-widest uppercase text-sm">
            Streamer Name // File
          </span>
        </div>

        {/* Ссылки как элементы интерфейса */}
        <div className="flex flex-wrap justify-center gap-4 text-xs uppercase">
          <a href="#link" className="border border-emerald-900 px-3 py-1.5 bg-emerald-950/20 hover:border-emerald-400 hover:text-white transition-all">
            [ broadcast ]
          </a>
          <a href="#link" className="border border-emerald-900 px-3 py-1.5 bg-emerald-950/20 hover:border-emerald-400 hover:text-white transition-all">
            [ community ]
          </a>
          <a href="#link" className="border border-emerald-900 px-3 py-1.5 bg-emerald-950/20 hover:border-emerald-400 hover:text-white transition-all">
            [ feed ]
          </a>
        </div>

        {/* Копирайт в виде строки кода */}
        <div className="text-[10px] text-emerald-700 uppercase tracking-wider text-center md:text-right">
          <p>Status: Ready // © 2026</p>
        </div>
      </div>
    </footer>
  );
}