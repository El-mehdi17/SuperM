import { BrowserRouter,Route,Routes,NavLink } from "react-router-dom";
import Home from "./Home"
import Login from "./Login"
import Cart from "./cart "
import Products from "./products"
import {ThreeDMarqueeDemo} from "../components/ThreeDMarqueeDemo"
import { useEffect, useState } from "react";
import Error from "./error"
import Layout from "../Layout";
import { useSelector } from "react-redux";

export default function Navbar(){
   let seti=useSelector(state=>state.cart.cart)
    let [icon,setIcon]=useState("🔆")
    let [cas,setCas]=useState("light")
    let [box,setbox]=useState("#0a0a0a")
  let testicon=()=>{
      if (icon === "🔆" || cas === "morning") {
    setIcon("🌙");
    setCas("night");
    setbox("white")
  } else {
    setIcon("🔆");
    setCas("morning");
    setbox("#0a0a0a")
  }
  }
useEffect(function(){
document.body.className=cas
},[cas])
   return(
    <BrowserRouter>
    <header style={{boxShadow:`0 0 5px ${box}` }}>
        <h1>SuperM</h1>
    <div className="div">
        <button onClick={testicon}><p>{icon}</p></button>
    <ul>
        <li>
        <NavLink to="/">Home</NavLink></li>
        <li><NavLink to="./Login">Login</NavLink></li>
        <li><NavLink to="./Products">Products</NavLink></li>
    </ul>
    <span><NavLink to="./Cart">Cart ({seti})</NavLink></span>
    </div>
    </header>

    <Routes>
     
        <Route path="/" element={<Home />}/>
        <Route path="/Login" element={<Login />}/>
        <Route path="/Products" element={<Products />}/>
        <Route path="/Cart" element={<Cart />}/>
        <Route path="*" element={<Error />}/>
    </Routes>
    
    </BrowserRouter>
   ) 
} 