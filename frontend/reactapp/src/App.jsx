import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Resetpassword from "./pages/Resetpassword.jsx";
import Emailverrify from "./pages/Emailverify.jsx";
import { ToastContainer} from 'react-toastify';
import "./App.css";

function App() {
  

  return (
    <>
    <ToastContainer/>
    <Routes>
       <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/reset-password" element={<Resetpassword/>}/>
        <Route path="/verify-email" element={<Emailverrify/>}/>
    </Routes>
    </>
  )
}

export default App;
