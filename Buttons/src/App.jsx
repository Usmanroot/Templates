import React from 'react'
import Button from './Buttons/Buttons_1.jsx'
import ButonGradient from './Buttons/Buttons_gradient.jsx'
import Button_2 from './Buttons/Buttons_2.jsx'
import Btn3d from './Buttons/Btn3d.jsx'

export default function App() {
  return (
    <div className='flex flex-col gap-4 items-center justify-center h-screen'>
      <Btn3d text='test' variant='primary'/>
      <Btn3d text='test' variant='secondary'/>
      <Btn3d text='test' variant='success'/>
      <Btn3d text='test' variant='danger'/>
      <Btn3d text='test' variant='warning'/>
      <Btn3d text='test' variant='info'/>
      <Btn3d text='test' variant='dark'/>
      <Btn3d text='test' variant='light'/>
    </div>
  )
}
