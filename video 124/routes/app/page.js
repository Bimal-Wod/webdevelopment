

"use client"
// import { headers } from "next/headers";
import Image from "next/image";

export default function Home() {

  let data ={
    name:"bimal",
    role:"programmer"
  }

  const handleClick = async()=>{
    let a = await fetch("/api/add", {method:"POST", headers:{
      "Content-Type":"application/json",
  },
  body:JSON.stringify(data),
})
    let res = await a.json();
    console.log(res)
  }
  return (
    <div>
      hey i am bimal
      <h1 className="text-xl font-bold">Next.js api route demo</h1>
      <button onClick={handleClick}>click me </button>
    </div>
  );
}
