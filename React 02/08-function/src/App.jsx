// import React from 'react'

// const App = () => {

//   // function click(){
//   //   console.log("you clicked me");
    
//   // }
//   return (
//     <div>
//       <button onClick={function(){
//         console.log("hiiii");
        
//       }}>clickme</button>
//     </div>
//   )
// }

// export default App

import React from 'react'

const App = () => {
    function onChanging(value){
        console.log(value);
        
    }

  return (
    <div>
      <input onChange={function(elem){
        onChanging(elem.target.value)
        
      }} type="text" />
    </div>
  )
}

export default App

