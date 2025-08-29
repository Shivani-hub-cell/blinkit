import React from 'react'
import Slider_1 from '../Images/Slider image/Slider1.webp'
import Slider_2 from '../Images/Slider image/Slider2.avif'
import Slider_3 from '../Images/Slider image/Slider3.avif'
import Slider_4 from '../Images/Slider image/Slider4.avif'
import Slideone from '../Images/Slider image/Slideone.avif'
import Slidetwo from '../Images/Slider image/Slidetwo.avif'
import Slidethree from '../Images/Slider image/Slidethree.avif'
import Slidefour from '../Images/Slider image/Slidefour.avif'
import Slidefive from '../Images/Slider image/Slice-5_4.avif'
import Slidesix from '../Images/Slider image/Slice-6_5.avif'
import Slideseven from '../Images/Slider image/Slice-7_3.avif'
import Slideeight from '../Images/Slider image/Slice-8_4.avif'
import Slidenine from '../Images/Slider image/Slice-9_3.avif'
import Slideten from '../Images/Slider image/Slice-10.avif'
import Slide11 from '../Images/Slider image/Slice-11.avif'
import Slide12 from '../Images/Slider image/Slice-12.avif'
import Slide13 from '../Images/Slider image/Slice-13.avif'
import Slide14 from '../Images/Slider image/Slice-14.avif'
import Slide15 from '../Images/Slider image/Slice-15.avif'
import Slide16 from '../Images/Slider image/Slice-16.avif'
import Slide17 from '../Images/Slider image/Slice-17.avif'
import Slide18 from '../Images/Slider image/Slice-18.avif'
import Slide19 from '../Images/Slider image/Slice-19.avif'
import Slide20 from '../Images/Slider image/Slice-20.avif'
import '../css/Slider.css'
import { useNavigate } from 'react-router-dom'
import { Ourproducts } from '../Components/Products'


function Slider() {

 let go= useNavigate()

   let Dairy=Ourproducts.filter(doc=>doc.category=="Dairy, Bread & Eggs")
  // let selectdata=Dairy.slice(0,4)
  //  console.log(Dairy)
  let Rolling=Ourproducts.filter(doc=>doc.category=="Rolling paper & tobacco")
  let Snacks=Ourproducts.filter(doc=>doc.category=="Snacks & Munchies")
  let Fresheners=Ourproducts.filter(doc=>doc.category=="Mouth fresheners")
  let Drinks=Ourproducts.filter(doc=>doc.category=="Cold Drinks & Juices")
  let Candy=Ourproducts.filter(doc=>doc.category=="Candies & Gums")
  let Fruits=Ourproducts.filter(doc=>doc.category=="Vegetables & Fruits")

  let allproducts=(item)=>{
    go("/Allproducts",{state:item})
    // console.log(item)
  }

  return (
   <>

    <div className='slider'>
      <img onClick={()=>allproducts(Rolling)} src={Slider_1}/>
    </div>

    <div className='sliderMain'>
    <div className='slider2'>
      <img onClick={()=>allproducts(Fresheners)} src={Slider_2}/>
    </div>
      <div className='slider3'>
      <img onClick={()=>allproducts(Rolling)} src={Slider_3}/>
    </div>
      <div className='slider4'>
      <img src={Slider_4}/>
    </div>
    </div>


<div className="slidemain">
  <div className="slone">
    <img onClick={()=>allproducts(Rolling)} src={Slideone} alt=""/>
  </div>

  <div className="sltwo">
    <img onClick={()=>allproducts(Dairy)} src={Slidetwo} alt=""/> 
  </div>

  <div className="slthree">
    <img onClick={()=>allproducts(Fruits)} src={Slidethree}/>
  </div>

  <div className="slfour">
    <img onClick={()=>allproducts(Drinks)} src={Slidefour}alt=""/> 
  </div>

  <div className="slfour">
    <img onClick={()=>allproducts(Snacks)} src={Slidefive} alt=""/> 
  </div>
  <div className="slone">
    <img src={Slidesix} alt=""/>
  </div>

  <div className="sltwo">
    <img src={Slideseven} alt=""/> 
  </div>

  <div className="slthree">
    <img onClick={()=>allproducts(Candy)} src={Slideeight}/>
  </div>

  <div className="slfour">
    <img onClick={()=>allproducts(Fresheners)} src={Slidenine}alt=""/> 
  </div>

  <div className="slfour">
    <img src={Slideten} alt=""/> 
  </div>
</div>

<div className="slidemain">
  <div className="slone">
    <img src={Slide11} alt=""/>
  </div>

  <div className="sltwo">
    <img src={Slide12} alt=""/> 
  </div>

  <div className="slthree">
    <img src={Slide13}/>
  </div>

  <div className="slfour">
    <img src={Slide14}alt=""/> 
  </div>

  <div className="slfour">
    <img src={Slide15} alt=""/> 
  </div>
  <div className="slone">
    <img src={Slide16} alt=""/>
  </div>

  <div className="sltwo">
    <img src={Slide17} alt=""/> 
  </div>

  <div className="slthree">
    <img src={Slide18}/>
  </div>

  <div className="slfour">
    <img src={Slide19}alt=""/> 
  </div>

  <div className="slfour">
    <img src={Slide20} alt=""/> 
  </div>
</div>
   </>
  )
}

export default Slider