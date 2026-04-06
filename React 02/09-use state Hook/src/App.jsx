// import React, { useState } from 'react'

// const App = () => {
// const [num, setNum] = useState(10)
// const [name, Setname] =useState("lalu")
 

//   function change(){
//     setNum(20)
//     Setname("kiran")
//   }
//   return (
//     <div>
//       <h1>hii i an {num}</h1>
//       <h1>my name is{name}</h1>
//         <button onClick={change}>click mme</button>
//     </div>
//   )
// }

// export default App




// import React, { useState } from 'react'

// const App = () => {

//   const [num ,setnum] = useState(334)
//   function increase() {
//     setnum(num + 1)
//   }
//   function decrease (){
//     setnum(num - 1)
//   }

//   return (
//     <div>
//     <h1>{num}</h1>
//      <button onClick={decrease}>Decreass</button>
//      <button onClick={increase}>Increass</button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState({name: "kiran", age:21});
//    const change = () => {
//     const newNum = {...num}
//     newNum.name = "lali"
//     setNum(newNum)    
   
//    }

//   return (
//     <div>
//       <h1>{num.name},{num.age}</h1>
//       <button onClick={change}>click me</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState([12,23,4,54,5])

  const btnclick = () =>{
    setNum(prvs=>([...prvs,[32,43,5,5]]))
    // const newArr = [...num];
    // newArr.push(43)
    // setNum(newArr)
  }
  // {num.map(function(){
  //   return num
  // })}
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnclick} >click me</button>
    </div>
  )
}

export default App
