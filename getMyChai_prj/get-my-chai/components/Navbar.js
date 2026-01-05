"use client"
import React from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'
import { useState } from 'react'

const Navbar = () => {
  const { data: session } = useSession()
  const [showdropdown, setShowdropdown] = useState(false)
  // if(session) {  
  //     return <>   
  //        Signed in as {session.user.email} <br/>     
  //         <button onClick={() => signOut()}>Sign out</button>
  //         </>
  // }
  return (
    <nav className='bg-gray-900 text-white flex justify-between items-center
    px-4 h-16 '>
      
        <Link className="logo text-lg font-bold text-white flex justify-center items-center" href={'/'}>
        <img src="tea.gif" width={50} alt="" />
        <span>Get Me A Chai
         </span>
         </Link>
        
      {/* <ul classNamenNameName='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign Up</li>
        <li>Login</li>
      </ul> */}
      <div>
        {session && <> <button onClick={()=>{setShowdropdown(!showdropdown)}} onBlur={()=>{setTimeout(()=>{
            setShowdropdown(false)
        }, 300); }} id="dropdownDefaultButton" data-dropdown-toggle="dropdown" className="inline-flex items-center justify-center text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm mx-2 px-4 py-2.5 text-center leading-5 rounded-2xl" type="button">
            Welcome {session.user.email}
            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
          </button>

         
          <div id="dropdown" className={`z-10 ${showdropdown?"":"hidden"} bg-neutral-primary-medium absolute border border-default-medium rounded-base shadow-lg w-44`}>
            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton ">
              <li>
                <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</Link>
              </li>
              <li>
                <Link href={`/${session.user.name}`} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
              </li>
              
              <li>
                <Link onClick={()=>{signOut()}} href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</Link>
              </li>
            </ul>
          </div>


        </>}
    
        {session && <button type="button" className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 mx-2 text-center leading-5 rounded-2xl" onClick={() => { signOut() }}>LogOut</button>
        }
        {!session && <Link href={"/login"}>
          <button type="button" className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 mx-2 py-2.5 text-center leading-5 rounded-2xl" onClick={() => { signIn("github") }}>Login</button>
        </Link>}

      </div>
    </nav>
  )
}

export default Navbar
