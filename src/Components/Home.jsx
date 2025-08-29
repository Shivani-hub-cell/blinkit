import React from 'react'
import Navbar from '../Home component/Navbar'
import Slider from '../Home component/Slider'
import Products from '../Home component/Products'
import Footer from '../Home component/Footer'



function Home() {
  return (
    <>
      <Navbar/>
      <Slider/>
      <Products/>
      <Footer/>
    </>
  )
}

export default Home