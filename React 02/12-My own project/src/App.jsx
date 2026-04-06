import React from 'react'
import Section1  from './components/section1'

const App = () => {
  return (
  <div  className='h-screen w-full  text-white'>
    <div className='relative h-full w-full'>
      <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D" alt="image" />
    </div>

    <div>
      <Section1 />   
    </div>
      
  </div>
  )
}

export default App
