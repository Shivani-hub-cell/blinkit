
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Signup from './Components/Signup';
import Login from './Components/Login';
import Home from './Components/Home';
import Navbar from './Home component/Navbar';
import Productdetails from './Home component/Productdetails';
import Products from './Home component/Products';
import Allproducts from './Home component/Allproducts';
import Cart from './Home component/Cart';
import LoginModal from './Home component/LoginModel';


function App() {
  return (
   <>
    <BrowserRouter>
     {/* <Link to={"/Signup"}></Link>
     <Link to={"/Login"}></Link>  &nbsp;&nbsp; &nbsp;&nbsp;
     <Link to={"/Home"}></Link>
     <Link to={"/Navbar"}></Link> */}
     <Link to={"/Cart"}></Link>






      <Routes>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/' element={<Login/>}/>
        <Route path='/Home' element={<Home/>}/>
        <Route path='/Navbar' element={<Navbar/>}/>
        <Route path='/Productdetails' element={<Productdetails/>}/>
        <Route path='/Products' element={<Products/>}/>
        <Route path='/Allproducts' element={<Allproducts/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/LoginModal' element={<LoginModal/>}/>


      </Routes>
    </BrowserRouter>
   </>
  );
}

export default App;
