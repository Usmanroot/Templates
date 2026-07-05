import React from 'react'
import Car from '../components/Moshinka.jpg'
import Buttons_1 from './Buttons_1'

export default function Card_4() {
  return (
    <div className='w-[320px] bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:translate-y-[-5px] hover:bg-white/25'>
      <div className='p-3'>
        {/* Картинка со скруглением внутри карточки */}
        <img src={Car} alt="cool image" className='w-full h-[180px] object-cover rounded-xl shadow-inner' />
      </div>
      
      <div className='flex flex-col p-4 pt-1 gap-y-3'>
        <div className='flex flex-col gap-y-1'>
          <span className='text-xs font-semibold uppercase tracking-wider text-blue-500'>New Arrival</span>
          <h1 className='text-2xl font-bold text-white'>Cyber Car</h1>
        </div>
        
        <div>
          <p className='text-sm text-slate-500 leading-relaxed'>
            Futuristic design with premium materials and high performance characteristics.
          </p>
        </div>
        
        <div className='flex items-center justify-between mt-2 pt-2 border-t border-white/10'>
          <span className='text-2xl font-black text-white'>$49.99</span>
          <div className='w-1/2'>
            <Buttons_1 text='Buy Now' />
          </div>
        </div>
      </div>
    </div>
  )
}