import React from 'react'
import Base from './components/Swiper_Base.jsx'
import Cyber from './components/Swiper_Cyber.jsx'
import Product from './components/Swiper_Product.jsx'

export default function App() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
      {/* <Base/> */}
      {/* <Cyber/> */}
      <Product/>
    </div>
  )
}
