import React, { useEffect, useState } from 'react'

const Statedemp = () => {
  useEffect(()=>{
    console.log("componentdidmount")
  },[])
    const[update,setUpdate]=useState(0);
    useEffect(()=>{
      console.log("componentdidupdate")
    },[update])
    useEffect(()=>{
      return()=>{
      console.log("componentdidmount")
      }
    },[])
  return (
   <>c 
   <center>
     <buton onClick={()=>setUpdate(update+1)}>+</buton><br></br>
     <h1>
{update}
     </h1><br></br>
     <button>-</button>
   </center>
   </>
  )
}

export default Statedemp