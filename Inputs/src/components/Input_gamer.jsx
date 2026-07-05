import React from 'react';

export default function Input_gamer() {
  return (
    <div className="w-full max-w-sm">
      {/* <label className="block text-xs uppercase font-bold tracking-widest text-purple-400 mb-2 px-1">
        Никнейм на стриме
      </label> */}
      <div className="relative rounded-md shadow-sm">
        <input
          type="text"
          placeholder="Streamer Name"
          className="w-full bg-[#12131a] text-white placeholder-gray-600 text-sm rounded border border-zinc-800 px-4 py-3 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-200"
        />
      </div>
    </div>
  );
}