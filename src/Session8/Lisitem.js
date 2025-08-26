import React from 'react'

const Lisitem = (props) => {
  return (
    <div>
        <ol>
            {
                props.data.map((a,b)=>(
                    <li key={b}>{a}</li>
                ))
            }
        </ol>

    </div>
  )
}

export default Lisitem