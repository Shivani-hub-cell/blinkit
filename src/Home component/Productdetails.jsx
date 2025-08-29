
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import '../css/Productdetails.css'
import Navbar from './Navbar'
import Footer from './Footer'

function Productdetails() {
    let loc = useLocation()
    console.log(loc)

    let [image, setimage] = useState(loc.state.image1)
   


    let changeimage = (item) => {
        setimage(item)
    }

    // let [det,setdet]=useState(loc.state)

  


    let bag=(item)=>{
        
    let already = JSON.parse(localStorage.getItem("cart")) || []

    // filterdata by id---------------------------------
    let filterdata = already.filter(data=>data.id==item.id)
    // console.log(filterdata)
    let existdata=filterdata[0]

    if(existdata){
        alert("already in cart")
    }else {
            already.push(item);
            localStorage.setItem("cart",JSON.stringify(already));
            alert("Item added to cart successfully!");
    }

    }

    return (
        <>
        <Navbar/>
            <div className='contain'>
                <div className='left'>
                    <img src={image} className='Main-image' />
                    <div className='down'>
                        <img src={loc.state.image1} onClick={() => changeimage(loc.state.image1)}  />
                        <img src={loc.state.image2} onClick={() => changeimage(loc.state.image2)} />
                        <img src={loc.state.image3} onClick={() => changeimage(loc.state.image3)} />
                    </div>
                </div>

                <div className='right'>
                    <div className='title' >
                    <p >{loc.state.name}</p>
                    </div>
                    <div>
                        <span className="price" >₹{loc.state.price}</span>
                        <del><span className="old-price">₹{loc.state.discount_price}</span></del>
                    </div>
                    <div className="category" >{loc.state.category}</div>
                    <div className="rating">★★★☆☆ (3.3) | 25 Reviews</div>
                    <div className="quantity">{loc.state.quantity}</div>
                    <div className="description">{loc.state.description}</div>
                    <div className="unit">{loc.state.unit}</div>

                    <div className="add-to-bag">
                    <button onClick={() => bag(loc.state)}>Add to Cart</button>
                    </div>

                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Productdetails