import React from 'react'
import Left from "./left";
import Right from "./right";

const mainpage = (props) => {
    console.log(props);
    
  return (
    <div className='py-8  px-6 flex items-center gap-10 h-[90vh]'>
      <Left/>
      <Right user={props.user}/>
    </div>
  )
}

export default mainpage
