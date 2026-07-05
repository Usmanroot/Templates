import React from 'react';

export default function Footer_ragerate() {
  return (
    <footer className="bg-[#111] text-zinc-400 py-12 px-6 border-t-4 border-red-600">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        
        {/* Левая колонка: Название с наклоном */}
        <div className="text-center md:text-left">
          <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">
            STREAMER <span className="text-red-600">NAME</span>
          </h4>
          <p className="text-xs uppercase tracking-widest text-zinc-600 mt-1">No pain no gain</p>
        </div>

        {/* Средняя колонка: Соцсети кнопками-плашками */}
        <div className="flex justify-center gap-3">
          <a href="#twitch" className="w-10 h-10 bg-zinc-900 hover:bg-red-600 text-white flex items-center justify-center font-bold uppercase text-xs -translate-y-1 transition-all rounded-sm -skew-x-6 hover:-translate-y-2 active:-translate-y-1">
            TW
          </a>
          <a href="#discord" className="w-10 h-10 bg-zinc-900 hover:bg-red-600 text-white flex items-center justify-center font-bold uppercase text-xs -translate-y-1 transition-all rounded-sm -skew-x-6 hover:-translate-y-2 active:-translate-y-1">
            DS
          </a>
          <a href="#twitter" className="w-10 h-10 bg-zinc-900 hover:bg-red-600 text-white flex items-center justify-center font-bold uppercase text-xs -translate-y-1 transition-all rounded-sm -skew-x-6 hover:-translate-y-2 active:-translate-y-1">
            X
          </a>
        </div>

        {/* Правая колонка: Копирайт */}
        <div className="text-center md:text-right text-xs uppercase tracking-wider text-zinc-500">
          <p>Created by File</p>
          <p className="text-[10px] mt-1 text-zinc-600">All rights secured. 2026</p>
        </div>

      </div>
    </footer>
  );
}