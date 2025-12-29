import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // const [name, setName] = useState("bimal")
  const [form, setForm] = useState({eamil:"", phone:""})

  const handleClick = ()=>{
    alert("i am clicked")
  }
  const handleMouseOver = ()=>{
    alert("i am mouse over")
  }
  const handleNameChange = (e)=>{
    // setName(e.target.value)
    setForm({...form , [e.target.name]:e.target.value})
    console.log(form)
  }

  return (
    <>
      
      <div className="button">
        <button onClick={handleClick}>click me</button>
      </div>
      {/* <div onMouseOver={handleMouseOver} className="red">
        i am red
      </div> */}
      <div className="container">
        <input type="text" name='email' value={form.email} onChange={handleNameChange}/>
        <input type="text" name='phone' value={form.phone} onChange={handleNameChange}/>
      </div>
    </>
  )
}

export default App
