import React, { useContext, useState } from 'react'
import "./Navbar.css"
import {assets} from '../../../frontend_assets/assets'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
const Navbar = ({setShowLogin}) => {
    const [menu,setMenu]=useState("home");
    const {getTotalCartAmount,token,setToken}=useContext(StoreContext);
    const Navigate=useNavigate();
    const logout=()=>{
        //remove the cookie form localstorage
           localStorage.removeItem("token");
           setToken("");
           Navigate("/");
        
    }
  return (
    <div className="Navbar">
        <Link to="/"><img src={assets.logo} alt="" className='logo'/></Link>
        <ul className="navbar-menu">
            <Link to="/"onClick={()=>setMenu("home")}className={menu==="home"?"active":""}>home</Link>
            <a href="#explore-menu" onClick={()=>setMenu("products")}className={menu==="products"?"active":""}>Products</a>
            <a href="#Our-Stores" onClick={()=>setMenu("Our-Stores")}className={menu==="Our-Stores"?"active":""}>Our-Stores</a>
            <a href="#footer" onClick={()=>setMenu("contact-us")}className={menu==="contact-us"?"active":""}>contact us</a>
            
        </ul>
        <div className='navbar-right'>
        <button onClick={() => Navigate("/admin-login")}>
           <img src={assets.profile_icon} alt="" />
           </button>  
            <div className="navbar-search-icon">
                <Link to="/cart" href=""><img src={assets.basket_icon} alt="" /></Link>
                <div className={getTotalCartAmount()===0?"":"dot"}></div>
            </div>
            {!token?  <button onClick={()=>setShowLogin(true)}>sign in</button>
            :<div className='navbar-profile'>
                     <img src={assets.profile_icon} alt="" />
                     <ul className="nav-profile-dropdown">
                        <li onClick={()=>Navigate('/myorders')}>
                        <img src={assets.bag_icon} alt="" />
                        <p>Orders</p>
                        </li>
                        <hr />
                        <li onClick={logout}>
                       <img src={assets.logout_icon} alt="" />
                       <p>Logout</p>
                        </li>
                     </ul>
            </div>
            }
          
        </div>
    </div>
  )
}

export default Navbar