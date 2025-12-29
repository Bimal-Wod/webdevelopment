import { useState } from 'react'
import { useForm } from "react-hook-form"
import './App.css'


function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm()

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve()
      }, d * 1000);
    })
  }

  const onSubmit = async (data) => {
    // await delay(2)
    let r = await fetch("http://localhost:3000/",{method:"POST",
      headers:{"Content-Type":"application/json",},body:JSON.stringify(data)
    })
    let res = await r.text()

    console.log(data, res)
  }

  return (

    <>
      {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input placeholder='username' type="text"  {...register("username", {
            required: {
              value: true
              , message: "the field is required"
            }, minLength: {
              value: 3, message: "the length is 3"
            }, maxLength: {
              value:
                8, message: "THE LENGHT IS 8"
            }

          })} />
          {errors.username && <div>{errors.username.message}</div>}
          <br />
          <input placeholder='password' type="password"  {...register("password",{ minLength:{
            value:7,message:"the length is 3"}})} />
          {errors.password && <div>{errors.password.message}</div>}

          <br />
          <input disabled={isSubmitting} type="submit" value="Submit" />
          {errors.myform && <div>{errors.myform.message}</div>}

        </form>
      </div>
    </>
  )
}

export default App
