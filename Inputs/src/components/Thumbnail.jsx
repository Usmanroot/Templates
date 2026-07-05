import React, { useState } from 'react';

export default function Thumbnail() {
  const [enabled, setEnabled] = useState(false);

  return (
    <label className="flex items-center gap-4 cursor-pointer select-none">
      {/* Кастомный тумблер */}
      <div 
        onClick={() => setEnabled(!enabled)}
        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${
          enabled ? 'bg-purple-600' : 'bg-zinc-800'
        }`}
      >
        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
          enabled ? 'translate-x-6' : 'translate-x-0'
        }`}></div>
      </div>
      
      {/* Текст */}
      <span className="text-sm uppercase tracking-wider font-semibold text-zinc-300">
        Скрыть мой ник на стриме
      </span>
    </label>
  );
}