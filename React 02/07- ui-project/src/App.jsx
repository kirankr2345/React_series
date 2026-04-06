import React from 'react'
import Section1 from "./assets/section1/section1";
import Section2 from "./assets/section2/section2";

const App = () => {
   const user = [
        {
         img:'https://plus.unsplash.com/premium_photo-1661777204046-d7fae72dbcdd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
         intro:'',
         tag:'Satiesfied'
        },
        {
         img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
         intro:'',
         tag:'Underserved'
        },
        { 
         img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
         intro:'',
         tag:'UnserBanged'
        }
    ]
  return (
   <div>
    <Section1 user={user}/>
    <Section2/>
   </div>
  )
}

export default App
