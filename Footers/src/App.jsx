import React from 'react'
import Footer_Minimal from './components/Footer_minimal'
import Footer_Gamer from './components/Footer_gamer'
import Footer_Cybertech from './components/Footer_cybertech'
import Footer_ragerate from './components/Footer_ragerate'

export default function App() {
  return (
    <div className='flex flex-col justify-end min-h-screen'>
      {/* <Footer_Minimal/> */}
      {/* <Footer_Gamer/> */}
      {/* <Footer_Cybertech/> */}
      <Footer_ragerate/>
    </div>
  )
}
