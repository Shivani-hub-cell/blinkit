import React from 'react';
import { Link, } from 'react-router-dom'
import '../css/LoginModal.css';
import logo_icon from '../Images/Blinkit_Logo.png'



const LoginModal = ({ onClose }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>←</button>
        <div className="modal-content">
          <img src={logo_icon} alt="blinkit" className="logo" />
          <h2>India's last minute app</h2>
          <p>Log in or Sign up</p>
          <div className="input-box">
            <span>+91</span>
            <input type="tel" placeholder="Enter mobile number" />
          </div>
             <Link to={"/Products"} className="continue-btn">Continue</Link> 
          <p className="terms">
            By continuing, you agree to our <a href="#">Terms of service</a> & <a href="#">Privacy policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
