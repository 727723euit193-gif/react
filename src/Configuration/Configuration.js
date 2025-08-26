import React from 'react'
import Login from '../Login/Login'
import Signup from '../Signup/Signup'
import Home from '../Home/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


const Configuration = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Login/>}></Route>
            <Route path='/signup' element={<Signup/>}></Route>
            <Route path='/home' element={<Home/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configuration