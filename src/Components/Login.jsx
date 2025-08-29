import React, { useState } from "react";

import "../css/Login.css"

import "../Components/Signup"
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Login(){

 let [data,setdata]= useState([])

 let navigate=useNavigate()

 let inputvalue=(e)=>{
  setdata(
    {...data,[e.target.name]:e.target.value}
  )
 }

 let login=()=>{


  let allusers=JSON.parse(localStorage.getItem("users")) || []

  let filterdata=allusers.filter(user=> user.email== data.email)

  let existuser=filterdata[0]
  console.log(existuser)


  if(!existuser){
    Swal.fire({
      icon: "error",
      title: "invalid email.."
    });
  }
    
  else if(existuser.email==data.email && existuser.password==data.password){
    Swal.fire({
      title: "login !",
      icon: "success"
    });

    localStorage.setItem("loginUser", JSON.stringify(existuser));
    navigate("/Home")
   localStorage.setItem("login", existuser.username)
    // navigate("/Home")

    
 }
    else{
      Swal.fire({
        icon: "error",
        title: "invalid users.."
      });
         
        }


  // localStorage.setItem("login",JSON.stringify(data))

 }

  return(
    <>
    <div className="containerr">

     <div className="Form">
      
      <h1>Login</h1>
      <input type="email" placeholder="email" name="email" onChange={inputvalue}/>
      <input type="password" placeholder="password" name="password" onChange={inputvalue}/>
      <button onClick={login}>Login</button>
      <p class="link"><a href="http://localhost:3000/Signup">Create an Account</a></p>
      </div>
      </div>
    </>
  )
}

export default Login  

