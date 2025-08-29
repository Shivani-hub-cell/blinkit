import Navbar from './Navbar'
import Footer from './Footer'
import { useLocation, useNavigate } from 'react-router-dom'

import '../css/Allproducts.css'
// import { useEffect } from 'react'


function Allproducts() {

   let loc= useLocation()
   let a=loc.state
   


let go= useNavigate()

  //productdetails
  let productdetails=(info)=>{
    go("/Productdetails",{state:info})
  }

  return (
    <div>
        <Navbar/>

        <div className='product-grid'>
        {a.map((item)=>{
            return (
            <>
            <div className='product' onClick={()=>productdetails(item)}>
                <img src={item.image1}/>
                <h5>{item.name}</h5>
              <p>${item.discount_price}</p>
              <p><del>${item.price}</del></p>
            </div>     
            </>
       )
       })}
       </div>

        <Footer/>
    </div>
  )
}

export default Allproducts;
