import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../css/Cart.css';
import { Link } from 'react-router-dom';


function Cart() {
        let cartdata = JSON.parse(localStorage.getItem("cart")) || [];
         cartdata.reverse(); 
        // console.log(data)
        //totalcart price----------------------------
        // let totalprice=cartdata.reduce(totalfun,0)

        // function totalfun(total,item){
        //     return total+parseInt(item.price*item.quantity)
        // }
        //   console.log(totalprice)



let Cartitem = ({ouritem}) => {
        
let [updatequantity,setupdatequantity]=useState (ouritem.quantity)


let increment=()=>{
    setupdatequantity(++updatequantity)

    let notupdatequantity = cartdata.filter(data => data.id != ouritem.id)
    // console.log(notupdatequantity)

    // update quantity in localstorage----------------
    let updatequant = cartdata.filter(data => data.id == ouritem.id)
    let shivani= updatequant[0]
    if(shivani) {
        ouritem.quantity = updatequantity

    }

    notupdatequantity.push(shivani)
    localStorage.setItem("cart",JSON.stringify(notupdatequantity))

}

let decrement=()=>{
 if(updatequantity>1){
    setupdatequantity(--updatequantity)
  }
 else{
  setupdatequantity(1)
 }
 
 // update quantity in localstorage----------------
    let updatequant = cartdata.filter(data => data.id == ouritem.id)
    if(updatequant) {
        ouritem.quantity = updatequantity

    }
    localStorage.setItem("cart",JSON.stringify(updatequant))

}

    return(
        <>
          
           <tr>
             <td className="item-cell">
                <img src={ouritem.image1} alt={ouritem.name} />                           
                   <h3>{ouritem.name}</h3>
               </td>
                {/* <p>Category: {ouritem.category}</p> */}
                   <td> <p> ₹{ouritem.discount_price}</p></td> 

                  <td>
                     <div className="qty-buttons">
                          <button onClick={decrement}>-</button>
                          <p> {updatequantity}</p>
                         <button onClick={increment}>+</button>
                      </div>
                    </td>
                  <td>₹{ouritem.discount_price*ouritem.quantity}</td>

                {/* <td><p>Unit: {ouritem.unit}</p></td>   */}
                 <td> <button  className="remove-btn" onClick={()=>removecartitem(ouritem)}>x</button>
               </td>
                               
              </tr>

        </>
    )
}

// remove cart item---------------------

let removecartitem=(item)=>{
    let filtercartdata=cartdata.filter(data=> data.id!=item.id)

    localStorage.setItem("cart",JSON.stringify(filtercartdata))
    window.location.reload()
}


    return (
        <>
            <Navbar />
            <div className="cart-container">
                <h1>Your Cart</h1>

                {/* <div className="cart-items"> */}
                 <table className="cart-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total</th>
                            <th>Remove</th>
                        </tr>
                    </thead>
                       <tbody>
                    {cartdata.map((item) => {
                       return(
                        <>
                        <Cartitem ouritem={item}/>
                        </>
                       )
                       
                    })}
                    </tbody>
                    </table>
          


          <div className='final-price'>
              <div className='bottom-btn'>
                <p>Sub Total : </p>
                 <Link to={"/Home"}><button className='shop-btn'>Back to shop</button></Link>  
                <button className='checkout-btn'>Checkout</button>
              </div>
          </div>
            </div>


      <Footer />
        </>
    );
}

export default Cart;


















