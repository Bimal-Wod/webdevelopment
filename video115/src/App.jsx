import { useState } from 'react'
import { createBrowserRouter, RouterProvider, Routes } from "react-router"
import './App.css'
import Navbar from './components/Navbar'
import About from './components/About'
import Login from './components/Login'
import User from './components/User'
import Home from './components/Home'

function App() {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<><Navbar/><Home/></>
    },
    {
      path:"/login",
      element:<><Navbar/><Login/></>
    },
    {
      path:"/about",
      element:<><Navbar/><About/></>
    }
  ])
  

  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
