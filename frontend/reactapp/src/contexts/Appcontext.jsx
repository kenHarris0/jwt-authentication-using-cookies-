import React, { useEffect, useState } from 'react'
import {createContext} from 'react'
import axios from 'axios';
import {toast } from 'react-toastify';

 export const Appcontext =createContext();

const AppcontextProvider = ({children}) => {
  const backendurl= import.meta.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
  const[loggedin,isloggedin]=useState(false);
    const[userdata,setuserdata]=useState(false);

const getAuthstate=async()=>{
  try{
    const {data}= await axios.post(`${backendurl}/api/auth/is-auth`,{},{withCredentials:true});
    if(data.success){
      isloggedin(true);
      getUserdata();
    }
    else{
      isloggedin(false);
    }

  }
  catch(error){
    isloggedin(false);
  }
}
    const getUserdata= async()=>{
      try{
        const {data}= await axios.get(`${backendurl}/api/user/user-data`,{withCredentials:true});
        if(data.success){
          setuserdata(data.data);
        }
        else{
          toast.error(error.message)
        }

      }
      catch(error){
toast.error(data.message)
      }



    }

useEffect(()=>{
getAuthstate();
},[])

    const value={
        backendurl,
        loggedin,
        isloggedin,
        userdata,
        setuserdata,
        getUserdata
        
    }
  return (
    <div>
        <Appcontext.Provider value={value}>
            {children}
        </Appcontext.Provider>
      
    </div>
  )
}

export default AppcontextProvider
