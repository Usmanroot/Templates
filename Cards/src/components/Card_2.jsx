import React from 'react'
import Car from '../components/Moshinka.jpg'
import Buttons_1 from './Buttons_1'

export default function Card_2() {
  return (
    <div className='w-[500px] rounded-lg shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-300'>
      <div>
        <img src={Car} alt="cool image" className='w-full h-[250px]'/>
      </div>
      <div className='flex flex-col p-4 gap-y-2'>
        <div className='flex justify-between items-center mb-2'>
          <h1 className='text-2xl font-bold'>Card Title</h1>
          <p className='text-lg font-extrabold text-blue-500'>$19.99</p>
        </div>
        <div>
          <p className='text-gray-500'>Lorem ipsum dolor sit amet.</p>
        </div>
        <div className='flex flex-col'>
          <Buttons_1 text='Button'/>
          {/* <Buttons_1 text='+' variant='light'/> */}
        </div>
      </div>
    </div>
  )
}
