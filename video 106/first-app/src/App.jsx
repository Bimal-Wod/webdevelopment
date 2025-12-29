import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/footer'
import Card from './components/Card'


function App() {
  

  return (
   <>
      <Navbar/>
      <Card/>
      <Footer/>
   </>
  )
}

export default App
