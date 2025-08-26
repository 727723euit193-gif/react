import React from 'react'
import Lisitem from './Lisitem'

const Array = () => {
    const arr=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div>
        <h1>Array Component</h1>
       <Lisitem data={arr}/>
    </div>
  )
}

export default Array