import React from 'react'
import Navbar from "./navbar";
import MainPage from "./main page";

const section1 = (props) => {
  
  return (
    <div className='h-screen w-full'>
     <Navbar/>
     <MainPage user={props.user}/>
    </div>
  )
}

export default section1
