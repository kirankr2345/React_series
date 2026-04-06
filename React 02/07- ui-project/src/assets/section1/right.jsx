import React from 'react'
import RightCard from "./rightCard";

const right = (props) => {
  return (
    <div id='right' className='h-full w-2/3p-6 flex flex-nowrap justify-evenly gap-6 overflow-x-auto'>
        {props.user.map(function(elem,idx){
            return <RightCard key={idx} id={idx}image={elem.img} tag={elem.tag}/>
        })}
  
    </div>
  )
}

export default right
