import React from 'react';

export default function Input_rage() {
  return (
    <div className="w-full max-w-lg">
      <label className="block text-xs uppercase font-black text-red-500 italic tracking-wide mb-1">
        Ваше сообщение <span className="text-red-600">*</span>
      </label>
      <textarea
        rows="4"
        placeholder="Напиши что-нибудь эпичное..."
        className="w-full bg-zinc-900 text-zinc-100 placeholder-zinc-700 text-sm border-b-4 border-r-2 border-zinc-800 p-4 outline-none focus:border-red-600 transition-all resize-none"
      ></textarea>
    </div>
  );
}