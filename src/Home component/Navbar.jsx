
import React, { useEffect, useState } from 'react'
import logo_icon from '../Images/Blinkit_Logo.png'
import cart_icon from '../Images/cart.png'
import '../css/Navbar.css'
import { Link, } from 'react-router-dom'
import LoginModal from '../Home component/LoginModel';
import { Ourproducts } from '../Components/Products'
import { useNavigate } from 'react-router-dom'



function Navbar() {



const navigate = useNavigate();




  const [showLogin, setShowLogin] = useState(false);

  let loggedin = localStorage.getItem("login")
  console.log(loggedin)

  //  let loggedin = useLocation()
  //  console.log(loggedin)



  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to={"/Home"}><img src={logo_icon} alt="Blinkit Logo" /></Link>
      </div>

      {/* Location */}
      <div className="location">
        📍 <span>Delivery in 11 minutes</span>
      </div>



      {/* Search */}

<div className="search-wrapper"  onClick={() => navigate("/Allproducts", { state: Ourproducts })} >
  <div className="search-box-with-scroll">
    <span className="search-icon">🔍</span>
    <div className="scrolling-placeholder">
      <div className="scrolling-text">
        {["Dairy", "Rolling", "Snacks", "Fresheners", "Drinks", "Candy", "Fruits"].map((item, index) => (
          <div className="scroll-item" key={index}>
            Search "{item}"
          </div>
        ))}
      </div>
    </div>
  </div>
</div>


      {/* <div className="search-box">
        🔍
        <input type="text" placeholder="Search for products" />
      </div> */}

      {/* User and Cart */}
      <div className="user-cart">

        <div className='username'>
          <span >{loggedin}</span>
        </div>

        <div className="login-btn">
          <button onClick={() => setShowLogin(true)}>Login</button>

          {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
        </div>

        {/* <button className="login-btn">
         <Link to={"/"}> <span>Login</span></Link> 
        </button> */}


        <button className="cart">
          <Link to={"/Cart"}><img src={cart_icon} /></Link>
        </button>
      </div>
    </nav>
  )
}

export default Navbar































// {loggedInUser ? (
//           <>
//             <span className="loggedin">Hello, {loggedInUser.username}</span>
//             <button className="login-btn" onClick={handleLogout}>Logout</button>
//           </>
//         ) : (
//           <Link to="/">
//             <button className="login-btn">Login</button>
//           </Link>
//         )}



// const [loggedInUser, setLoggedInUser] = useState(null);
// const navigate = useNavigate();

//   useEffect(() => {
//   const user = JSON.parse(localStorage.getItem('loginUser'));
//   setLoggedInUser(user);
// }, []);

//   const handleLogout = () => {
//   localStorage.removeItem('loginUser'); // Remove user from localStorage
//   setLoggedInUser(null);                // Clear state
//   navigate('/');                        // Redirect to login/home page
// };
