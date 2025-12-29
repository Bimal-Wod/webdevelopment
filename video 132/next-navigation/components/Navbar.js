
"use client"
import React from 'react'
import { usePathname } from 'next/navigation'

const Navbar = () => {
    const usepathname= usePathname()
  return (
    <div>
      It's Navbar {usepathname}
    </div>
  )
}

export default Navbar
