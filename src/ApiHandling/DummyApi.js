import axios from 'axios'
import React from 'react'

const DummyApi = () => {
    
    const handleget = () =>{
        axios.get ("https://jsonplaceholder.typicode.com/users")
    .then(res =>{
        console.log("response==============",res)
    })
    }
  return (
    <div>
        <h1>Welcome to Api Handling!!!</h1>
        <button onClick={handleget}>Get</button>
    </div>
  )
}

export default DummyApi