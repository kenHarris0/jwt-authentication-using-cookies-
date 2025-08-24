import React, { useContext, useEffect, useState } from "react";
import { Appcontext } from "../contexts/Appcontext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Emailverify = () => {
  const { backendurl, getUserdata } = useContext(Appcontext);
  const navigate = useNavigate();
  const [otpsent, setOtpsent] = useState(false);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    }
  };

  const handleOtpSend = async () => {
    try {
      const res = await axios.post(
        `${backendurl}/api/auth/send-verify-otp`,
        {},
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success("OTP sent to your email");
        setOtpsent(true);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleOtpVerify = async () => {
    try {
      const finalOtp = otp.join(""); // combine into single string
      const { data } = await axios.post(
        `${backendurl}/api/auth/verify-email`,
        { otp: finalOtp },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        await getUserdata();
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    handleOtpSend();
  }, []);

  return (
    <div id="email-verfy">
      <h1 className="email-verfy-head">Email Verification</h1>
      <p>We have sent a 6 digit OTP to your registered email address</p>
      <p>Enter your six digit OTP to verify:</p>

      {/* 6 OTP boxes */}
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        {otp.map((digit, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(e.target.value, index)}
            style={{
              width: "40px",
              height: "50px",
              textAlign: "center",
              fontSize: "20px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          />
        ))}
      </div>

      <button onClick={handleOtpSend} className="email-verfy-btn" style={{ marginTop: "20px" }}>
        Resend OTP
      </button>

      <div className="email-verfy-box" style={{ marginTop: "20px" }}>
        <button onClick={handleOtpVerify} className="email-verfy-btn">
          Verify
        </button>
      </div>
    </div>
  );
};

export default Emailverify;
