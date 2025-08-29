import React, { useState } from "react";

import "../css/Signup.css"
// import signupImage from '../Images/Aesthetic.jpg'
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Signup(){

  let [userdata,setuserdata]= useState([])

  let go=useNavigate()

  let inputvalue=(e)=>{
    setuserdata(
      {...userdata,[e.target.name]:e.target.value}
    )
  }

  let signup=()=>{
    
    //ye use hota hai data ko get karne ke liye. or object me convert krne ke liye. or koi data nhi ho to wo khali (empty) Array [] pass kre.
    let alreadyuser = JSON.parse(localStorage.getItem("users")) || [];

    //filter----
    //filter ke andr ek currentkey pass kr di. "data" jo hai wo currentkey hai.
    let filterdata = alreadyuser.filter((data) => data.email == userdata.email);
    //filterdata ko ek key define kr dege..Array ka key(index number) jo hota hai wo kaha se start hota hai [0] zero se.isko hum ek variable me store kra lege(existuser jo hai wo variable hai). 
    let existuser = filterdata[0]
    //  console.log(existuser)


    if(!userdata.username || !userdata.email || !userdata.password || !userdata.number){
      Swal.fire({
        icon: "error",
        title: "All fields are mandatory..."
      });
    }
    else if (existuser) {
      Swal.fire({
        icon: "error",
        title: "Already signup..."
      });

      go("/")

    } else {
     
      //sbse last me data add krne ke liye push method ka use krte hai.
      alreadyuser.push(userdata);
      //iska use value ko string me convert krne ke liye use hota hai...or hum key kuch bi rakh sakte hai(yaha "users" jo hai wo key hai). ye key value pair me save krte hai setitem.
      localStorage.setItem("users", JSON.stringify(alreadyuser));
      Swal.fire({
        title: "signup success!",
        icon: "success"
      });
      go("/")

    }
    // localStorage.setItem("signup",JSON.stringify(userdata))
  
  }

  return(
    <>
    <div className="container">

    {/* <div className="image-panel">
      <img src={signupImage} alt="signup"/>
    </div> */}

      <div className="form-panel">
      <h1>Sign up</h1>
      {/* {userdata.username}
      {userdata.email}
      {userdata.password} */}
      <input type="text" placeholder="username" name="username" onChange={inputvalue}/>
      <input type="email" placeholder="email" name="email" onChange={inputvalue}/>
      <input type="password" placeholder="password" name="password" onChange={inputvalue} />
      <input type="number" placeholder="number" name="number" onChange={inputvalue}/>
      <button onClick={signup}>signup</button>
      </div>
      </div>
    </>

  )
}

export default Signup 
