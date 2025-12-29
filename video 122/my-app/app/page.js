// "use client"

import Image from "next/image";
import Navbar from "@/components/Navbar";
import fs from "fs/promises"
// import { useState,useEffect } from "react";

export default function Home() {
  // const [count, setCount] = useState(0)
  console.log("hey i am bimal")
  let a= fs.readFile(".gitingnore")
  a.then(e=>{console.log(e.toString())})

  return (
   <div>
    <Navbar/>
    hey i am count component
     {/* {count}
    <button onClick={()=>setCount(count + 1)}>click me</button> */}
   </div>
  );
}
