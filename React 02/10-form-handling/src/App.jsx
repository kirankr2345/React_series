// import React from 'react'

// const App = () => {

//   const btnSubmit = (elem) =>{
//     console.log("submittedd");
//     elem.preventDefault()
    
//   }
//   return (
//     <div>
//       <form onSubmit={btnSubmit}>
//         <input type="text"placeholder='Eneter yoor name' />
//         <button>submit</button>
//      </form>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'

const App = () => {

const [name, setName] = useState('')

    const submitHandler = (elem) => {
        elem.preventDefault()
      console.log("submitted by",name);
      setName('')
      
    }
    

  return (
    <div>
       <form onSubmit={submitHandler}>
          <input type="text"placeholder='Eneter yoor name' value={name} onChange={(elem) =>{
                setName(elem.target.value)
                
          }} />
          <button>submit</button>
      </form>      
    </div>
  )
}

export default App


