import React from 'react'
import '../css/Footer.css'
import '@fortawesome/fontawesome-free/css/all.min.css';


function Footer() {
  return (

    <footer className="footer">

      <div className="footer-links">
        {/* Useful Links */}
        <div className="footer-column">
          <h4 className="footer-title">Useful Links</h4>
          <ul className="footer-list1">
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Press</li>
            <li>Lead</li>
            <li>Value</li>
            <li>Privacy</li>
            <li>Terms</li>
            <li>FAQs</li>
            <li>Security</li>
            <li>Mobile</li>
            <li>Contact</li>
            <li>Partner</li>
            <li>Franchise</li>
            <li>Seller</li>
            <li>Warehouse</li>
            <li>Deliver</li>
            <li>Resources</li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h4 className="footer-title2">Categories <span className="see-all">see all</span></h4>
          <ul className="footer-list2">
            <a href='https://blinkit.com/cn/fresh-vegetables/cid/1487/1489'><li>Vegetables & Fruits</li></a>
            <a href='https://blinkit.com/cn/milk/cid/14/922'> <li>Dairy & Breakfast</li></a>
            <a href='https://blinkit.com/cn/cold-drinks-juices/soft-drinks/cid/332/1102'><li>Cold Drinks & Juices</li></a>
            <li>Instant & Frozen Food</li>
            <a href='https://blinkit.com/cn/milk/cid/14/922'><li>Bakery & Biscuits</li></a>
            <li>Sweet Tooth</li>
            <li>Dry Fruits, Masala & Oil</li>
            <li>Sauces & Spreads</li>
            <li>Paan Corner</li>
            <li>Organic & Premium</li>
            <li>Pharma & Wellness</li>
            <li>Cleaning Essentials</li>
            <li>Ice Creams & Frozen Desserts</li>
            <li>Personal Care</li>
            <li>Beauty & Cosmetics</li>
            <li>Fashion & Accessories</li>
            <li>Stationery Needs</li>
            <li>Books</li>
            <li>Print Store</li>
            <li>E-Gift Cards</li>
            <li>Munchies</li>
            <li>Tea, Coffee & Health Drinks</li>
            <li>Atta, Rice & Dal</li>
            <li>Chicken, Meat & Fish</li>
            <li>Baby Care</li>
            <li>Home & Office</li>
            <li>Pet Care</li>
            <li>Electronics & Electricals</li>
            <li>Toys & Games</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© Blink Commerce Private Limited, 2016-2025</p>

        <div className="footer-apps">
          <span>Download App</span>
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="app-badge" />
          <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="app-badge" />
        </div>


        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
        </div>

      </div>

      {/* Disclaimer text */}
      <p className="footer-disclaimer">
        “Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM” which is a real estate services business operated by “Redstone Consultancy Services Private Limited”.
      </p>

    </footer>

  )
}

export default Footer