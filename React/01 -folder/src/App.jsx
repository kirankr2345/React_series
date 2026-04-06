// import React from 'react'

// const App = () => {
//   return (
//     <>
//      <div>
//       <h1>hello</h1>
//       <h2>hii how are you</h2>
//     </div>
//     <div> hloo guys</div>
//     </>
//   )
// }

// export default App

import axios from 'axios'
import React, { useState } from 'react'

const App = () => {
    const [mappedData, setMappedData] = useState([])

    const getData = async () => {
      const response =  await axios.get('https://jsonplaceholder.typicode.com/posts')
    console.log(response.data.title);
     const mapped = response.data.map((item) => {
      console.log(item.id);
     
    })
    setMappedData(mapped)
    }

  return (
    <div>
    <h1>{mappedData.length > 0 ? 'Data loaded' : 'Click button'}</h1>
      <button onClick={getData}>get data</button>
    </div>
  )
}

export default App
