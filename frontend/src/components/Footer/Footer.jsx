import React from 'react'
import './Footer.css'
import { assets } from '../../../frontend_assets/assets'

const Footer = () => {
  return (
    <div>
        <div className="footer" id='footer'>
          <div className="footer-content">
            <div className="footer-content-left">
                <h2>The Golden Bean</h2>
               <p>Millionaire brownie: If you have a sweet-tooth, this is a sandwich you have to taste. In this layered treat, a soft buttery caramel lies nestled between a chocolate chip brownie and a layer of rich dark chocolate truffle.</p>
               <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
               </div>
            </div>
            <div className="footer-content-right">
               <h2>COMPANY</h2>
               <ul>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
               </ul>
            </div>
            <div className="footer-content-center">
                 <h2>GET IN TOUCH</h2>
                 <ul>
  
                  <li>khedekartanmay6@gmail.com</li>
                  <li>rohanjagtap78389@gmail.com@gmail.com</li>
                 </ul>
            </div>
          </div>
          <hr />
              <p className="footer-copyright">
               Copyright 2025 @ TheGoldenBean.com - All Right Reserved.
              </p>
        </div>
               
    </div>
  )
}

export default Footer