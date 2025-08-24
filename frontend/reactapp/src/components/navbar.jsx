import React from 'react'
import { useNavigate } from 'react-router-dom'
import './navbar.css'
import { useContext ,useState} from 'react'
import { Appcontext } from '../contexts/Appcontext'
import axios from 'axios'


const Navbar = () => {
    const navigator = useNavigate();
    const {loggedin,userdata,backendurl,isloggedin,setuserdata}=useContext(Appcontext);
    const[extra,showExtra]=useState(false);

    const handleLogout= async()=>{
      try{
        const {data}=await axios.post(`${backendurl}/api/auth/logout`,{},{withCredentials:true});
        if(data.success){
          navigator('/');
          isloggedin(false);
          setuserdata(null);


        }
      }
      catch(error){
toast.error(error.message);
      }
        

    }
  return (
    <div id='navv'>
      <h1>Authapp</h1>
      <div className='nav-links'>
    {loggedin && userdata?.name 
  ? (
      <div style={{ position: "relative" }}>
        <button 
          className='aftr-login' 
          onClick={() => showExtra(!extra)}
        >
          {userdata.name[0].toUpperCase()}
        </button>
        
        {extra && (
          <div className='logout-verify'>
            <h2 onClick={handleLogout}>Logout</h2>
            {!userdata.isAccountVerified && (
              <h2 onClick={() => navigator("/verify-email")}>Verify Email</h2>
            )}
          </div>
        )}
      </div>
    ) 
  : <button onClick={() => navigator("/login")} className='nav-btn'>Login</button>
}

    </div>
    </div>
  )
}

export default Navbar
