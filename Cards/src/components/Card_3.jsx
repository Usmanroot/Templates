import React from 'react'
import Car from '../components/Moshinka.jpg'
import Buttons_1 from './Buttons_1'

export default function Card_3() {
  return (
    <div className='w-[600px] h-[220px] bg-white rounded-xl shadow-md overflow-hidden flex transition-all duration-300 hover:scale-[1.02] hover:shadow-xl'>
      {/* Левая часть с картинкой */}
      <div className='w-2/5 h-full relative overflow-hidden'>
        <img src={Car} alt="cool image" className='w-full h-full object-cover' />
      </div>
      
      {/* Правая часть с контентом */}
      <div className='w-3/5 flex flex-col p-5 justify-between'>
        <div>
          <div className='flex justify-between items-start mb-1'>
            <h1 className='text-xl font-bold text-gray-800 line-clamp-1'>Card Title</h1>
            <p className='text-xl font-extrabold text-blue-600'>$29.99</p>
          </div>
          <p className='text-sm text-gray-600 line-clamp-3'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est, theoretical background and practical layout elements.
          </p>
        </div>
        
        <div className='flex justify-end gap-x-2 mt-2'>
          <Buttons_1 text='Button' />
        </div>
      </div>
    </div>
  )
}