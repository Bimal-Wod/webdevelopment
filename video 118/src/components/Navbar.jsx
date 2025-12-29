import React from 'react'

const Navbar = ({adjective, getAdjective}) => {
  return (
    <div>
      i am {adjective} Navbar
      <button onClick={()=>{getAdjective()}}> {getAdjective()} </button>
    </div>
  )
}

export default Navbar
