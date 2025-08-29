import React from 'react'
import { Ourproducts } from '../Components/Products'
import '../css/Products.css'
import { useLocation, useNavigate } from 'react-router-dom'


const scrollLeft = (id) => {
  document.getElementById(id).scrollBy({ left: -300, behavior: 'smooth' });
};

const scrollRight = (id) => {
  document.getElementById(id).scrollBy({ left: 300, behavior: 'smooth' });
};




function Products() {
  // console.log(Ourproducts)

  let loc = useLocation()
  console.log(loc.state)

  let go = useNavigate()



  //productdetails
  let productdetails = (info) => {
    go("/Productdetails", { state: info })
  }


  let Dairy = Ourproducts.filter(doc => doc.category == "Dairy, Bread & Eggs")
  // let selectdata=Dairy.slice(0,6)
  //  console.log(Dairy)
  let Rolling = Ourproducts.filter(doc => doc.category == "Rolling paper & tobacco")
  let Snacks = Ourproducts.filter(doc => doc.category == "Snacks & Munchies")
  let Fresheners = Ourproducts.filter(doc => doc.category == "Mouth fresheners")
  let Drinks = Ourproducts.filter(doc => doc.category == "Cold Drinks & Juices")
  let Candy = Ourproducts.filter(doc => doc.category == "Candies & Gums")
  let Fruits = Ourproducts.filter(doc => doc.category == "Vegetables & Fruits")

  let allproducts = (item) => {
    go("/Allproducts", { state: item })
    // console.log(item)
  }


  return (
    <div>



      <h1>Dairy, Bread & Eggs</h1>
      <h6 onClick={() => allproducts(Dairy)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("dairy-scroll")} className='scroll-btn' >←</button>
        <div id="dairy-scroll" className="carousel-scroll">
          {/* <div className='main'> */}
          {Dairy.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>
        {/* </div> */}

        <button onClick={() => scrollRight("dairy-scroll")} className='scroll-btn'  >→</button>
      </div>




      <h1>Rolling paper & tobacco</h1>
      <h6 onClick={() => allproducts(Rolling)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Rolling-scroll")} className='scroll-btn' >←</button>
        <div id="Rolling-scroll" className="carousel-scroll">
          {Rolling.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Rolling-scroll")} className='scroll-btn'  >→</button>
      </div>


      <h1>Snacks & Munchies</h1>
      <h6 onClick={() => allproducts(Snacks)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Snacks-scroll")} className='scroll-btn' >←</button>
        <div id="Snacks-scroll" className="carousel-scroll">

          {Snacks.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Snacks-scroll")} className='scroll-btn'  >→</button>
      </div>




      <h1>Mouth fresheners</h1>
      <h6 onClick={() => allproducts(Fresheners)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Fresheners-scroll")} className='scroll-btn' >←</button>
        <div id="Fresheners-scroll" className="carousel-scroll">

          {Fresheners.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Fresheners-scroll")} className='scroll-btn'  >→</button>
      </div>




      <h1>Cold Drinks & Juices</h1>
      <h6 onClick={() => allproducts(Drinks)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Drinks-scroll")} className='scroll-btn' >←</button>
        <div id="Drinks-scroll" className="carousel-scroll">

          {Drinks.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Drinks-scroll")} className='scroll-btn'  >→</button>
      </div>




      <h1>Candies & Gums</h1>
      <h6 onClick={() => allproducts(Candy)}>see all</h6>

      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Candy-scroll")} className='scroll-btn' >←</button>
        <div id="Candy-scroll" className="carousel-scroll">

          {Candy.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Candy-scroll")} className='scroll-btn'  >→</button>
      </div>





      <h1>Vegetables & Fruits</h1>
      <h6 onClick={() => allproducts(Fruits)}>see all</h6>


      <div className="carousel-wrapper">
        <button onClick={() => scrollLeft("Fruits-scroll")} className='scroll-btn' >←</button>
        <div id="Fruits-scroll" className="carousel-scroll">

          {Fruits.map((item) => {
            return (
              <>
                <div className='box1' onClick={() => productdetails(item)}>
                  <img src={item.image1} />
                  <h5>{item.name}</h5>
                  <p>₹{item.discount_price}</p>
                  <p><del>₹{item.price}</del></p>
                </div>
              </>
            )
          })}
        </div>

        <button onClick={() => scrollRight("Fruits-scroll")} className='scroll-btn'  >→</button>
      </div>


    </div>
  )
}

export default Products