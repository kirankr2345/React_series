import React from 'react'
import 'remixicon/fonts/remixicon.css'


const rightCard = (props) => {
  return (
    <div className='h-full w-70 shrink-0 bg-amber-500 rounded-4xl overflow-hidden relative'>
        
        <img className='h-full w-full object-cover' src={props.image} alt="" />
        <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between'>
            <h1 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-2xl font-semibold'>{props.id+1}</h1>
            <div>
                <p className='text-lg leading-normal text-ml text-white mb-7'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptates natus deleniti corrupti reprehenderit.</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-700 px-5 py-1  font-medium rounded-full text-white'>{props.tag}</button>
                    <button className='bg-blue-700 px-3 py-1  font-medium rounded-full text-white'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>

    </div>
    
  )
}

export default rightCard
