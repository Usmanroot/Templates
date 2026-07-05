import React from 'react'
import Buttons_1 from './Buttons_1.jsx'
import Car from '../components/Moshinka.jpg'

export default function Card_1() {
  return (
    <div className='w-[320px] bg-white rounded-lg shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-300'>
      <div>
        <img src={Car} alt="cool image" className='w-full' />
      </div>
      <div className='flex flex-col p-4 gap-y-2'>
        <div className='flex justify-between items-center mb-2'>
          <h1 className='text-2xl font-bold'>Card Title</h1>
          <p className='text-lg font-extrabold text-blue-500'>$19.99</p>
        </div>
        <div>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maiores fugit exercitationem beatae molestias earum ab voluptatum ex in doloribus autem.</p>
        </div>
        {/* <div className='flex justify-around'> */}
          <Buttons_1 text='Button' />
          {/* <Buttons_1 text='+' variant='light'/> */}
        {/* </div> */}
      </div>
    </div>
  )
}
