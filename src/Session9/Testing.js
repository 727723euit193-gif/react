import React from 'react'

const Testing = () => {
  return (
    <div>
      <style>
        {`
        .head1{
        display:grid;
        place-content:center;
       background-color:blue;
       height:50px;
        width:500px;
        border-radius:40px;
        padding-bottom:10px;
        padding-top:10px;
        transition: 2s ;
        }
        .head1:hover{
        width:700px;
        height:100px;
        background-color:green;
        color:white;
        
        }

        `}
      </style>
        <center>
    <div><h1 className='head1'><i>Welcome to skcet</i></h1></div>
  </center>
  </div>
  )
}

export default Testing