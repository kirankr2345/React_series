// import React from 'react'

// const card = (props) => {
    
//   return (
//     <div>
//         <div className='card'>
//             <img src={props.img} alt="" />
//       <h1>{props.user},{props.age}</h1>
//       <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. </p>
//       <button>click me</button>
//     </div>
//     </div>
//   )
// }

// export default card


import React from 'react'

const card = (props) => {
    console.log(props.btn);
    
  return (
    <div>
         <button onClick={props.btn}>clicl me</button>

    </div>
  )
}

export default card
