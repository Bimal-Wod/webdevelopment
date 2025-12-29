// import { useEffect } from "react"
import Reactl, {useEffect} from 'react'

const Navbar = ({color}) => {

    // run on every render
      useEffect(() => {
    alert('I am render on every run')
  })

//   run on first render
  useEffect(() => {
    alert('Hey i am run only when first render')
  }, [])

//   run when color was changed
  useEffect(() => {
    alert('color was changed')
  }, [color])

//   example of cleanup function

useEffect(() => {
  alert('hey i am running cuz of color was changed and this is render in app.jsx')

  return () => {
    alert('component is unmounted')
  }
}, [])


  return (
    <div>
      Hey I am bimal {color} is hehe.....
    </div>
  )
}

export default Navbar
