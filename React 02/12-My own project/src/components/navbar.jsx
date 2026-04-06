import React from 'react'

const navbar = () => {
  return (
    

      <div className='flex justify-evenly h-16 items-center absolute top-0 left-0 right-0 z-10 mt-5'>
        <div className='px-3 py-1.5 rounded-full flex items-center gap-10 '>
            <h1 className='text-3xl hover:scale-110 font-bold rounded-full'>nikckel</h1>
            <select className='text-xl font-bold' name="language" id="language-select">
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
            </select>
        </div>

          <div className='flex gap-6'>
            <select className='text-xl font-bold' name="price">
              <option className='text-white 'value="medium">Medium</option>
              <option className='text-white ' value="high">High</option>
              <option className='text-white 'value="low">Low</option>
              <option className='text-white 'value="any">Any</option>
            </select>
            <h1 className='text-2xl font-bold' >Company</h1>
            <h1 className='text-2xl font-bold'>For Account</h1>
          </div>

          <div className='flex gap-5'>
              <button className=' active:scale-90 px-5 py-3 bg-gray-400 rounded-full text-black'>Let Login </button>
              <button className=' active:scale-90 px-5 py-3 bg-blue-500 rounded-full text-white'>Get Started  </button>
          </div>
      </div>
    

  )
}

export default navbar
