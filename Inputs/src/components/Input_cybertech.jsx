import React from 'react';

export default function Input_cybertech() {
  return (
    <div className="w-full max-w-md font-mono">
      {/* <label className="block text-xs uppercase text-emerald-500 mb-1.5 tracking-wider">
        // ENTER_PROMO_CODE
      </label> */}
      <div className="flex border border-emerald-900 bg-black p-1 focus-within:border-emerald-400 transition-colors">
        <input
          type="text"
          placeholder="GGWP2026"
          className="flex-grow bg-transparent text-emerald-400 placeholder-emerald-900 text-sm px-3 py-2 outline-none uppercase tracking-widest"
        />
        <button className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-4 py-2 text-xs uppercase font-bold hover:bg-emerald-400 hover:text-black transition-colors">
          [ Submit ]
        </button>
      </div>
    </div>
  );
}