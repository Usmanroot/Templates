import React from 'react';

export default function Btn3d({ text = 'Кнопка', variant = 'primary', onClick }) {

  const baseButtonStyles = 'group relative cursor-pointer outline-none transition-transform duration-150 active:scale-95';
  const baseTopStyles = 'relative block -translate-y-1 rounded-xl px-8 py-4 text-lg font-bold text-white transition-transform duration-150 ease-in-out group-hover:-translate-y-1.5 group-active:-translate-y-0';

  const colorVariants = {
    primary:   ['bg-blue-800', 'bg-blue-600'],
    secondary: ['bg-slate-700', 'bg-slate-500'],
    success:   ['bg-emerald-800', 'bg-emerald-600'],
    danger:    ['bg-rose-800',    'bg-rose-600'],
    warning:   ['bg-amber-700',   'bg-amber-500'],
    info:      ['bg-cyan-800',    'bg-cyan-600'],
    dark:      ['bg-zinc-900',    'bg-zinc-700'],
    light:     ['bg-gray-400',    'bg-gray-200 !text-gray-800'], 
  };

  const [bottomBg, topBg] = colorVariants[variant] || colorVariants.primary;

  return (
    <button className={baseButtonStyles} onClick={onClick}>
      <span className="absolute inset-0 rounded-xl bg-black/40 blur-sm transition-all duration-150 group-hover:translate-y-0.5 group-active:translate-y-0"></span>

      <span className={`absolute inset-0 rounded-xl ${bottomBg}`}></span>
      
      <span className={`${baseTopStyles} ${topBg}`}>
        {text}
      </span>
    </button>
  );
}