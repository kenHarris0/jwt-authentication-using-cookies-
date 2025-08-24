import React, { useState, useContext } from 'react'
import { Appcontext } from '../contexts/Appcontext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Resetpassword = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const { backendurl, getUserdata } = useContext(Appcontext);

  const sendresetotp = async () => {
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/send-reset-otp`,
        { email },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent refresh
    try {
      const { data } = await axios.post(
        `${backendurl}/api/auth/reset-password`,
        { email, password, otp },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        getUserdata();
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div id="reset-pswd-div">
      <h1>Reset Password</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          placeholder="Enter your email"
          required
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          value={password}
          placeholder="Enter new password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="text"
          value={otp}
          placeholder="Enter OTP"
          required
          onChange={(e) => setOtp(e.target.value)}
        />

        <button type="button" onClick={sendresetotp}>
          Send/Resend OTP
        </button>

        <button type="submit">Reset Password</button>
      </form>
    </div>
  );
};

export default Resetpassword;
