import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './styless/loginpage.css'
import { useContext } from 'react';
import { Appcontext } from '../contexts/Appcontext';
import axios from 'axios';
import {toast } from 'react-toastify';


const Login = () => {
const[signup,setSignup]=useState("signup");
const[name,setname]=useState("");
const[email,setemail]=useState("");
const[password,setpassword]=useState("");
const navigator = useNavigate();

const { backendurl,isloggedin,getUserdata } = useContext(Appcontext);

const handlesubmit= async (e)=>{
e.preventDefault();
axios.defaults.withCredentials = true; 
try{
  if(signup==="signup"){
const {data}= await axios.post(`${backendurl}/api/auth/register`,{name,email,password},{withCredentials:true});
if(data.success){
  
  isloggedin(true);
  navigator("/");
  getUserdata();
  toast.success("Account created successfully");
}
else{
  toast.error(data.message);
}
  }
  else{
    const {data}= await axios.post(`${backendurl}/api/auth/login`,{email,password},{withCredentials:true});
    if(data.success){
      toast.success("Login successful");
        isloggedin(true);
        getUserdata();
  navigator("/");
      
    }
    else{
        toast.error(data.message);
    }
  }

}
catch(error){
  toast.error(error.message);

}


}


  return (
    <div id='login-div'>
           <h1>{signup==="signup"?"Create Account":"login"}</h1>
      
          <div id='login-btns'> 
           <form onSubmit={handlesubmit} className='login-form'>
    
            {signup==="signup" && <input type='text' placeholder='Name' value={name} id='name' name='name' onChange={(e)=>setname(e.target.value)} required/>}
            <input type='email' placeholder='Email' value={email} name='email' id='email' onChange={(e)=>setemail(e.target.value)} required/>
            <input type='password' placeholder='Password' value={password} name='password' id='password' onChange={(e)=>setpassword(e.target.value)}   required/>
            <p className='pointers' onClick={()=>navigator("/reset-password")}>forgot your password?</p>
            <button type='submit'>{signup==="signup"?"Sign Up":"Login"}</button>
           </form>
                        {signup === "signup" ? (
  <p className='pointers' onClick={() => setSignup("login")}>Already have an account? Log in now</p>
) : (
  <p className='pointers' onClick={() => setSignup("signup")}>Don’t have an account? Create one now</p>
)}
</div>


      
    </div>
  )
}

export default Login
