import { LogIn } from 'lucide'
import React, { useState } from 'react'




const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('') 
const [task, setTask] = useState([])


  const btnClicked = (elem) => {
    elem.preventDefault()

    const copyTask = [...task]
    copyTask.push([title,details])
    setTask(copyTask);
    
    
    
    
    setTitle('')
    setDetails('')
    
  }

  const deleteBtn = (ind) =>{
    console.log(ind);
    
    const copyTask = [...task]
    copyTask.splice(ind,1)
    setTask(copyTask)
  }
  


  return (
    <div className='bg-black h-screen text-white p-7 lg:flex ' >
      <form className=' items-start flex flex-col gap-10 lg:w-1/2 p-10' onSubmit={btnClicked}>
        <h1 className='text-4xl font-bold'>Add Note</h1>

        <input value={title} onChange={ (elem) => {
           setTitle(elem.target.value);
            
        }}  
        type="text" className='w-full border-2 px-4 py-2 rounded outline-none' 
        placeholder='Eneter the name' />

        <textarea value={details} className='w-full h-40 border-2 px-6 py-4 text-medium outline-none' onChange={ (elem) =>{
          setDetails(elem.target.value)
        }}
         placeholder='Write anything you want'></textarea>

         <button className=' active:scale-95 w-full px-3 py-2 bg-white rounded-2xl text-black text-2xl font-bold'
         >Add Note</button>
      </form>

      <div className='lg:w-1/2 p-7 lg:border-l-1 '>
        <h1 className='text-2xl'>Your Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 overflow-auto'>
          {task.map(function(elem,ind){
           return <div key={ind} className='w-43 h-43 bg-white rounded-2xl text-black flex justify-between flex-col '  >
                <div className=' p-4 items-start  ml-0'>
                  <h3 className='text-black font-bold '>{elem[0]}</h3>
                  <p className='text-gray-700 text-sm mt-1'>{elem[1]}</p>
                </div>
                <button className=' active:scale-90 bg-red-600 w-20 px-2 py-1 text-white rounded-2xl mb-1 '
                onClick={() => {
                  deleteBtn(ind)
                }}>Delete</button>
                
                
              

           </div>
              
          })}

        
          
          
        </div>
      </div>
    </div>
  )

}

export default App
